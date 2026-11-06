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

    // Verify caller is admin
    const { data: callerProfile } = await adminClient
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const callerRole = callerProfile?.role || 'student';
    if (callerRole !== 'admin') {
      return NextResponse.json({ ok: false, error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // Fetch site_sessions for the last 14 days
    const fourteenDaysAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString();
    const { data: sessions, error: sessionsError } = await adminClient
      .from('site_sessions')
      .select('user_id, started_at, active_seconds')
      .gte('started_at', fourteenDaysAgo);

    if (sessionsError) throw sessionsError;

    // Fetch user profiles for display
    const { data: profiles } = await adminClient
      .from('profiles')
      .select('id, full_name, email, role');

    const profileMap: Record<string, { name: string; role: string }> = {};
    if (profiles) {
      for (const p of profiles) {
        profileMap[p.id] = { name: p.full_name || 'User', role: p.role };
      }
    }

    // 1. Group active hours per day (YYYY-MM-DD)
    const dailyMap: Record<string, number> = {};
    // Seed last 7 days so chart is populated nicely
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      dailyMap[d] = 0;
    }

    // 2. Group active hours per user
    const userHoursMap: Record<string, number> = {};

    if (sessions) {
      for (const s of sessions) {
        const day = s.started_at ? s.started_at.split('T')[0] : '';
        const hours = (s.active_seconds || 0) / 3600;
        if (day) {
          dailyMap[day] = Number(((dailyMap[day] || 0) + hours).toFixed(2));
        }
        if (s.user_id) {
          userHoursMap[s.user_id] = Number(((userHoursMap[s.user_id] || 0) + hours).toFixed(2));
        }
      }
    }

    const dailyUsage = Object.entries(dailyMap).map(([date, hours]) => ({
      date: date.slice(5), // MM-DD
      fullDate: date,
      activeHours: hours,
    }));

    const userUsage = Object.entries(userHoursMap).map(([userId, hours]) => ({
      userId,
      name: profileMap[userId]?.name || 'User',
      role: profileMap[userId]?.role || 'student',
      activeHours: hours,
    })).sort((a, b) => b.activeHours - a.activeHours);

    return NextResponse.json({
      ok: true,
      dailyUsage,
      userUsage,
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
