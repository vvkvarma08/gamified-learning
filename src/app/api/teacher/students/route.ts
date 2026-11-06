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

    // Verify caller is teacher or admin
    const { data: callerProfile } = await adminClient
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const callerRole = callerProfile?.role || 'student';
    if (callerRole !== 'teacher' && callerRole !== 'admin') {
      return NextResponse.json({ ok: false, error: 'Forbidden: Teacher access required' }, { status: 403 });
    }

    // Teacher can ONLY see rows of users whose role = 'student'
    const { data: students, error: studentsError } = await adminClient
      .from('profiles')
      .select('id, full_name, email, role, last_seen_at, created_at')
      .eq('role', 'student')
      .order('last_seen_at', { ascending: false });

    if (studentsError) throw studentsError;

    // Fetch site_sessions for total active time
    const { data: sessions } = await adminClient
      .from('site_sessions')
      .select('user_id, active_seconds');

    const activeSecondsMap: Record<string, number> = {};
    if (sessions) {
      for (const s of sessions) {
        activeSecondsMap[s.user_id] = (activeSecondsMap[s.user_id] || 0) + (s.active_seconds || 0);
      }
    }

    // Fetch quiz_attempts for modules completed and avg score
    const { data: attempts } = await adminClient
      .from('quiz_attempts')
      .select('user_id, module_id, score, percentage');

    const studentQuizStats: Record<string, { totalScore: number; count: number; completedModules: Set<string> }> = {};
    if (attempts) {
      for (const a of attempts) {
        if (!studentQuizStats[a.user_id]) {
          studentQuizStats[a.user_id] = { totalScore: 0, count: 0, completedModules: new Set() };
        }
        studentQuizStats[a.user_id].totalScore += (a.percentage || a.score || 0);
        studentQuizStats[a.user_id].count += 1;
        // Pass mark 75%
        if ((a.percentage || a.score) >= 75) {
          studentQuizStats[a.user_id].completedModules.add(a.module_id);
        }
      }
    }

    const studentsResult = (students || []).map((s) => {
      const totalSec = activeSecondsMap[s.id] || 0;
      const hours = Math.floor(totalSec / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const timeFormatted = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

      const stats = studentQuizStats[s.id];
      const avgScore = stats && stats.count > 0 ? Math.round(stats.totalScore / stats.count) : 0;
      const modulesCompletedCount = stats ? stats.completedModules.size : 0;

      return {
        id: s.id,
        name: s.full_name || 'Student',
        email: s.email || 'No email',
        lastActive: s.last_seen_at,
        totalActiveTime: timeFormatted,
        totalActiveSeconds: totalSec,
        modulesCompleted: modulesCompletedCount,
        averageQuizScore: avgScore,
      };
    });

    return NextResponse.json({ ok: true, students: studentsResult });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
