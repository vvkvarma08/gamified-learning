import { NextResponse } from 'next/server';
import { serverSupabase, serviceRoleSupabase } from '@/lib/supabase-server';

export async function GET() {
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

    // Fetch classes
    const { data: classes, error: classesError } = await adminClient
      .from('classes')
      .select('id, name, grade, section, code, created_at')
      .order('created_at', { ascending: false });

    if (classesError) throw classesError;

    // Fetch class_teachers with teacher profiles
    const { data: classTeachers } = await adminClient
      .from('class_teachers')
      .select('class_id, teacher_id');

    // Fetch class_students
    const { data: classStudents } = await adminClient
      .from('class_students')
      .select('class_id, student_id');

    // Fetch all teachers for dropdown
    const { data: teachers } = await adminClient
      .from('profiles')
      .select('id, full_name, email')
      .eq('role', 'teacher');

    const teacherMap = new Map((teachers || []).map((t) => [t.id, t]));

    const classTeacherMap: Record<string, any[]> = {};
    for (const ct of classTeachers || []) {
      if (!classTeacherMap[ct.class_id]) classTeacherMap[ct.class_id] = [];
      const t = teacherMap.get(ct.teacher_id);
      if (t) classTeacherMap[ct.class_id].push(t);
    }

    const studentCountMap: Record<string, number> = {};
    for (const cs of classStudents || []) {
      studentCountMap[cs.class_id] = (studentCountMap[cs.class_id] || 0) + 1;
    }

    const enrichedClasses = (classes || []).map((c) => ({
      ...c,
      teachers: classTeacherMap[c.id] || [],
      studentCount: studentCountMap[c.id] || 0,
    }));

    return NextResponse.json({
      ok: true,
      classes: enrichedClasses,
      availableTeachers: teachers || [],
    });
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

    if (callerProfile?.role !== 'admin') {
      return NextResponse.json({ ok: false, error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { name, grade, section, teacherId } = await req.json();

    if (!name) {
      return NextResponse.json({ ok: false, error: 'Class name is required' }, { status: 400 });
    }

    // Insert class
    const { data: newClass, error: insertError } = await adminClient
      .from('classes')
      .insert({
        name: name.trim(),
        grade: Number(grade) || 6,
        section: (section || 'A').trim().toUpperCase(),
      })
      .select()
      .single();

    if (insertError) throw insertError;

    // If teacher selected, link them
    if (teacherId) {
      await adminClient.from('class_teachers').insert({
        class_id: newClass.id,
        teacher_id: teacherId,
      });
    }

    return NextResponse.json({ ok: true, class: newClass });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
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

    if (callerProfile?.role !== 'admin') {
      return NextResponse.json({ ok: false, error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { classId, teacherId, action } = await req.json();

    if (!classId || !teacherId) {
      return NextResponse.json({ ok: false, error: 'classId and teacherId are required' }, { status: 400 });
    }

    if (action === 'remove') {
      await adminClient
        .from('class_teachers')
        .delete()
        .eq('class_id', classId)
        .eq('teacher_id', teacherId);
    } else {
      // assign
      await adminClient.from('class_teachers').upsert(
        { class_id: classId, teacher_id: teacherId },
        { onConflict: 'class_id,teacher_id' }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

