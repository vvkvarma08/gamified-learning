import { NextResponse } from 'next/server';
import { serverSupabase, serviceRoleSupabase } from '@/lib/supabase-server';

export async function GET(req: Request) {
  try {
    const supabase = await serverSupabase();
    if (!supabase) {
      return NextResponse.json({ ok: false, error: 'Database not connected' }, { status: 503 });
    }

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const adminClient = serviceRoleSupabase() || supabase;

    const { data: callerProfile } = await adminClient
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const isAdmin = callerProfile?.role === 'admin';
    const isTeacher = callerProfile?.role === 'teacher';

    if (!isAdmin && !isTeacher) {
      return NextResponse.json({ ok: false, error: 'Forbidden: Teacher access required' }, { status: 403 });
    }

    const url = new URL(req.url);
    const studentId = url.searchParams.get('studentId');

    if (!studentId) {
      return NextResponse.json({ ok: false, error: 'studentId is required' }, { status: 400 });
    }

    // Student profile
    const { data: studentProfile } = await adminClient
      .from('profiles')
      .select('id, full_name, email, grade, last_seen_at')
      .eq('id', studentId)
      .maybeSingle();

    if (!studentProfile) {
      return NextResponse.json({ ok: false, error: 'Student not found' }, { status: 404 });
    }

    // 3D Game attempts
    const { data: gameAttempts } = await adminClient
      .from('game_attempts')
      .select('*')
      .eq('user_id', studentId)
      .order('created_at', { ascending: false });

    // Quiz attempts
    const { data: quizAttempts } = await adminClient
      .from('quiz_attempts')
      .select('*')
      .eq('user_id', studentId)
      .order('completed_at', { ascending: false });

    // Activity log
    const { data: activity } = await adminClient
      .from('activity_log')
      .select('*')
      .eq('user_id', studentId)
      .order('created_at', { ascending: false })
      .limit(25);

    // Compute metrics
    const attempts = gameAttempts || [];
    const totalGames = attempts.length;
    const completedGames = attempts.filter((a) => a.completed).length;
    const avgAccuracy =
      totalGames > 0
        ? Math.round(
            attempts.reduce((sum, a) => sum + (Number(a.accuracy_percentage) || 0), 0) / totalGames
          )
        : 0;
    const totalPlayTimeSec = attempts.reduce((sum, a) => sum + (a.time_spent_seconds || 0), 0);

    return NextResponse.json({
      ok: true,
      student: studentProfile,
      metrics: {
        totalGames,
        completedGames,
        averageAccuracy: avgAccuracy,
        totalPlayTimeSeconds: totalPlayTimeSec,
        totalPlayTimeMinutes: Math.round(totalPlayTimeSec / 60),
      },
      gameAttempts: attempts,
      quizAttempts: quizAttempts || [],
      activity: activity || [],
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

