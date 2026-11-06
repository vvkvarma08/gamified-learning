import { NextResponse } from 'next/server';
import { serverSupabase, serviceRoleSupabase } from '@/lib/supabase-server';

export async function POST(req: Request) {
  try {
    const supabase = await serverSupabase();
    if (!supabase) {
      return NextResponse.json({ ok: true, offline: true });
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const secondsToAdd = typeof body.activeSeconds === 'number' ? Math.max(0, Math.min(body.activeSeconds, 120)) : 30;
    const eventType = body.eventType;
    const courseId = body.courseId || null;
    const moduleId = body.moduleId || null;
    const details = body.details || {};

    const adminClient = serviceRoleSupabase() || supabase;

    // 1. Update profiles.last_seen_at
    await adminClient
      .from('profiles')
      .update({ last_seen_at: new Date().toISOString() })
      .eq('id', user.id);

    // 2. Fetch user's role
    const { data: profile } = await adminClient
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const role = profile?.role || 'student';

    // 3. Find recent open session in site_sessions (within last 3 minutes)
    const threeMinsAgo = new Date(Date.now() - 3 * 60 * 1000).toISOString();
    const { data: recentSessions } = await adminClient
      .from('site_sessions')
      .select('id, active_seconds')
      .eq('user_id', user.id)
      .is('ended_at', null)
      .gte('last_heartbeat_at', threeMinsAgo)
      .order('started_at', { ascending: false })
      .limit(1);

    const now = new Date().toISOString();
    if (recentSessions && recentSessions.length > 0) {
      const activeSession = recentSessions[0];
      await adminClient
        .from('site_sessions')
        .update({
          last_heartbeat_at: now,
          active_seconds: (activeSession.active_seconds || 0) + secondsToAdd,
        })
        .eq('id', activeSession.id);
    } else {
      await adminClient
        .from('site_sessions')
        .insert({
          user_id: user.id,
          started_at: now,
          last_heartbeat_at: now,
          active_seconds: secondsToAdd,
        });
    }

    // 4. Optionally record activity log event
    if (eventType) {
      await adminClient
        .from('activity_log')
        .insert({
          user_id: user.id,
          role,
          event_type: eventType,
          course_id: courseId,
          module_id: moduleId,
          details,
          created_at: now,
        });
    }

    return NextResponse.json({ ok: true, activeSeconds: secondsToAdd });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
