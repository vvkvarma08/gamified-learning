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
    const previewTeacherId = url.searchParams.get('teacherId');
    const effectiveTeacherId = (isAdmin && previewTeacherId) ? previewTeacherId : user.id;

    let query = adminClient
      .from('game_assignments')
      .select(`
        id,
        teacher_id,
        class_id,
        game_id,
        module_id,
        mode,
        difficulty,
        challenge_timer_seconds,
        target_score,
        target_accuracy,
        due_date,
        created_at
      `)
      .order('created_at', { ascending: false });

    if (!isAdmin || previewTeacherId) {
      query = query.eq('teacher_id', effectiveTeacherId);
    }

    const { data: assignments, error: assignmentsError } = await query;
    if (assignmentsError) throw assignmentsError;

    // Fetch classes and games for display names
    const { data: classRows } = await adminClient.from('classes').select('id, name');
    const { data: gameRows } = await adminClient.from('games').select('id, title, subject_key');

    const classNameMap = new Map((classRows || []).map((c) => [c.id, c.name]));
    const gameMap = new Map((gameRows || []).map((g) => [g.id, g]));

    const enriched = (assignments || []).map((a) => ({
      ...a,
      className: classNameMap.get(a.class_id) || 'Assigned Class',
      gameTitle: gameMap.get(a.game_id)?.title || a.game_id,
      subjectKey: gameMap.get(a.game_id)?.subject_key || 'General',
    }));

    return NextResponse.json({ ok: true, assignments: enriched });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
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

    const {
      classId,
      gameId,
      moduleId,
      mode = 'challenge',
      difficulty = 'medium',
      challengeTimerSeconds = 180,
      targetScore = 100,
      targetAccuracy = 75.0,
      dueDate,
    } = await req.json();

    if (!classId || !gameId) {
      return NextResponse.json({ ok: false, error: 'classId and gameId are required' }, { status: 400 });
    }

    const { data: assignment, error: insertError } = await adminClient
      .from('game_assignments')
      .insert({
        teacher_id: user.id,
        class_id: classId,
        game_id: gameId,
        module_id: moduleId || gameId,
        mode,
        difficulty,
        challenge_timer_seconds: Number(challengeTimerSeconds) || 180,
        target_score: Number(targetScore) || 100,
        target_accuracy: Number(targetAccuracy) || 75.0,
        due_date: dueDate || null,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (insertError) throw insertError;

    return NextResponse.json({ ok: true, assignment });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

