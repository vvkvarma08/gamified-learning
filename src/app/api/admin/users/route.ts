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

    // Verify caller has admin role
    const { data: callerProfile } = await adminClient
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const callerRole = callerProfile?.role || 'student';
    if (callerRole !== 'admin') {
      return NextResponse.json({ ok: false, error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // Fetch all profiles
    const { data: profiles, error: profilesError } = await adminClient
      .from('profiles')
      .select('id, full_name, email, role, last_seen_at, created_at')
      .order('created_at', { ascending: false });

    if (profilesError) throw profilesError;

    // Fetch active session aggregates
    const { data: sessions } = await adminClient
      .from('site_sessions')
      .select('user_id, active_seconds');

    const activeSecondsMap: Record<string, number> = {};
    if (sessions) {
      for (const s of sessions) {
        activeSecondsMap[s.user_id] = (activeSecondsMap[s.user_id] || 0) + (s.active_seconds || 0);
      }
    }

    const usersWithStats = (profiles || []).map((p) => {
      const totalSeconds = activeSecondsMap[p.id] || 0;
      const totalHours = Number((totalSeconds / 3600).toFixed(2));
      return {
        ...p,
        totalActiveSeconds: totalSeconds,
        totalActiveHours: totalHours,
      };
    });

    return NextResponse.json({ ok: true, users: usersWithStats, currentUserId: user.id });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
