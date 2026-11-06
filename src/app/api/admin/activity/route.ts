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

    const url = new URL(req.url);
    const filterUser = url.searchParams.get('userId');
    const filterRole = url.searchParams.get('role');
    const filterEvent = url.searchParams.get('eventType');
    const fromDate = url.searchParams.get('fromDate');
    const toDate = url.searchParams.get('toDate');

    let query = adminClient
      .from('activity_log')
      .select('id, user_id, role, event_type, course_id, module_id, details, created_at')
      .order('created_at', { ascending: false })
      .limit(200);

    if (filterUser) query = query.eq('user_id', filterUser);
    if (filterRole) query = query.eq('role', filterRole);
    if (filterEvent) query = query.eq('event_type', filterEvent);
    if (fromDate) query = query.gte('created_at', fromDate);
    if (toDate) query = query.lte('created_at', toDate);

    const { data: logs, error: logsError } = await query;
    if (logsError) throw logsError;

    // Fetch user profiles map for names/emails
    const { data: profiles } = await adminClient
      .from('profiles')
      .select('id, full_name, email');

    const profileMap: Record<string, { name: string; email: string }> = {};
    if (profiles) {
      for (const p of profiles) {
        profileMap[p.id] = { name: p.full_name || 'User', email: p.email || '' };
      }
    }

    const enrichedLogs = (logs || []).map((l) => ({
      ...l,
      userName: profileMap[l.user_id]?.name || 'Unknown User',
      userEmail: profileMap[l.user_id]?.email || '',
    }));

    return NextResponse.json({ ok: true, logs: enrichedLogs });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
