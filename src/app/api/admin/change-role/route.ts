import { NextResponse } from 'next/server';
import { serverSupabase, serviceRoleSupabase } from '@/lib/supabase-server';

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

    const { targetUserId, newRole } = await req.json();

    if (!targetUserId || !newRole) {
      return NextResponse.json({ ok: false, error: 'Missing targetUserId or newRole' }, { status: 400 });
    }

    if (newRole !== 'student' && newRole !== 'teacher') {
      return NextResponse.json({ ok: false, error: 'Invalid target role. Can only change between student and teacher.' }, { status: 400 });
    }

    // Protection: Admin cannot change their own role
    if (targetUserId === user.id) {
      return NextResponse.json({ ok: false, error: 'Administrators cannot change their own role.' }, { status: 400 });
    }

    // Fetch existing target profile
    const { data: targetProfile, error: targetError } = await adminClient
      .from('profiles')
      .select('id, email, role')
      .eq('id', targetUserId)
      .single();

    if (targetError || !targetProfile) {
      return NextResponse.json({ ok: false, error: 'Target user not found' }, { status: 404 });
    }

    if (targetProfile.role === 'admin') {
      return NextResponse.json({ ok: false, error: 'Cannot modify another administrator account.' }, { status: 400 });
    }

    const oldRole = targetProfile.role;

    // 1. Update profiles.role
    const { error: updateError } = await adminClient
      .from('profiles')
      .update({ role: newRole })
      .eq('id', targetUserId);

    if (updateError) throw updateError;

    // 2. Insert into role_changes audit trail
    await adminClient
      .from('role_changes')
      .insert({
        changed_by: user.id,
        target_user_id: targetUserId,
        old_role: oldRole,
        new_role: newRole,
        created_at: new Date().toISOString(),
      });

    // 3. Insert into activity_log
    await adminClient
      .from('activity_log')
      .insert({
        user_id: targetUserId,
        role: newRole,
        event_type: 'role_changed',
        details: {
          changed_by_admin: user.id,
          admin_email: user.email,
          previous_role: oldRole,
          new_role: newRole,
        },
        created_at: new Date().toISOString(),
      });

    return NextResponse.json({ ok: true, oldRole, newRole });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
