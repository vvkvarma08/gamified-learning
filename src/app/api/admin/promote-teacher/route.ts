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

    // Verify caller has admin role
    const { data: callerProfile } = await adminClient
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    if (callerProfile?.role !== 'admin') {
      return NextResponse.json({ ok: false, error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const body = await req.json();
    const email = body.email ? String(body.email).trim().toLowerCase() : '';
    const targetUserId = body.targetUserId ? String(body.targetUserId).trim() : '';

    if (!email && !targetUserId) {
      return NextResponse.json({ ok: false, error: 'Email or User ID is required' }, { status: 400 });
    }

    // Lookup user in profiles
    let query = adminClient.from('profiles').select('id, email, full_name, role, teacher_status');
    if (targetUserId) {
      query = query.eq('id', targetUserId);
    } else {
      query = query.ilike('email', email);
    }

    const { data: targetProfile, error: targetError } = await query.maybeSingle();

    if (targetError || !targetProfile) {
      return NextResponse.json({ ok: false, error: 'User account not found with that email' }, { status: 404 });
    }

    if (targetProfile.role === 'admin') {
      return NextResponse.json({ ok: false, error: 'Cannot modify an administrator account' }, { status: 400 });
    }

    // Promote to teacher: preserves email and password, only elevates role and status
    const { error: updateError } = await adminClient
      .from('profiles')
      .update({
        role: 'teacher',
        teacher_status: 'approved',
      })
      .eq('id', targetProfile.id);

    if (updateError) throw updateError;

    // Record in role_changes audit log
    await adminClient.from('role_changes').insert({
      changed_by: user.id,
      target_user_id: targetProfile.id,
      old_role: targetProfile.role,
      new_role: 'teacher',
      created_at: new Date().toISOString(),
    });

    // Record in activity_log
    await adminClient.from('activity_log').insert({
      user_id: targetProfile.id,
      role: 'teacher',
      event_type: 'role_changed',
      details: {
        action: 'promote_to_teacher',
        approved_by_admin: user.id,
        admin_email: user.email,
        target_email: targetProfile.email,
      },
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message: `User ${targetProfile.full_name || targetProfile.email} successfully promoted to Teacher.`,
      user: {
        id: targetProfile.id,
        email: targetProfile.email,
        fullName: targetProfile.full_name,
        role: 'teacher',
        teacherStatus: 'approved',
      },
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

