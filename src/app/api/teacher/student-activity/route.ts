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

    const url = new URL(req.url);
    const studentId = url.searchParams.get('studentId');

    if (!studentId) {
      return NextResponse.json({ ok: false, error: 'Missing studentId' }, { status: 400 });
    }

    // Security check: Target user MUST be a student! Teachers cannot inspect teachers or admin.
    const { data: targetProfile, error: targetError } = await adminClient
      .from('profiles')
      .select('id, full_name, email, role')
      .eq('id', studentId)
      .single();

    if (targetError || !targetProfile) {
      return NextResponse.json({ ok: false, error: 'Student not found' }, { status: 404 });
    }

    if (targetProfile.role !== 'student') {
      return NextResponse.json({ ok: false, error: 'Access forbidden: Can only view student activity' }, { status: 403 });
    }

    // Fetch activity log for this student
    const { data: activity, error: activityError } = await adminClient
      .from('activity_log')
      .select('id, event_type, course_id, module_id, details, created_at')
      .eq('user_id', studentId)
      .order('created_at', { ascending: false })
      .limit(100);

    if (activityError) throw activityError;

    return NextResponse.json({
      ok: true,
      student: targetProfile,
      activity: activity || [],
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
