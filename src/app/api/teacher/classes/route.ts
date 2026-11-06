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

    // Verify caller role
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
    // Support Admin Teacher-Preview: Admin can view any teacher's classes
    const previewTeacherId = url.searchParams.get('teacherId');
    const effectiveTeacherId = (isAdmin && previewTeacherId) ? previewTeacherId : user.id;

    // Find classes assigned to this teacher
    const { data: teacherClassLinks } = await adminClient
      .from('class_teachers')
      .select('class_id')
      .eq('teacher_id', effectiveTeacherId);

    const classIds = (teacherClassLinks || []).map((tc) => tc.class_id);

    let classes: any[] = [];
    if (classIds.length > 0) {
      const { data: classRows } = await adminClient
        .from('classes')
        .select('*')
        .in('id', classIds)
        .order('name');
      classes = classRows || [];
    } else if (isAdmin && !previewTeacherId) {
      // If admin viewing without a specific teacher filter, return all classes
      const { data: classRows } = await adminClient
        .from('classes')
        .select('*')
        .order('name');
      classes = classRows || [];
    }

    // Fetch students enrolled in these classes
    const targetClassIds = classes.map((c) => c.id);
    let classStudents: any[] = [];
    if (targetClassIds.length > 0) {
      const { data: studentLinks } = await adminClient
        .from('class_students')
        .select('class_id, student_id')
        .in('class_id', targetClassIds);
      classStudents = studentLinks || [];
    }

    // Fetch profiles for these students
    const studentUserIds = Array.from(new Set(classStudents.map((cs) => cs.student_id)));
    let studentProfiles: any[] = [];
    if (studentUserIds.length > 0) {
      const { data: profiles } = await adminClient
        .from('profiles')
        .select('id, full_name, email, last_seen_at, created_at')
        .in('id', studentUserIds);
      studentProfiles = profiles || [];
    } else if (classes.length === 0) {
      // Fallback: If no classes exist yet in the database, return students whose role = 'student'
      const { data: fallbackStudents } = await adminClient
        .from('profiles')
        .select('id, full_name, email, last_seen_at, created_at')
        .eq('role', 'student')
        .limit(30);
      studentProfiles = fallbackStudents || [];
    }

    const profileMap = new Map(studentProfiles.map((p) => [p.id, p]));

    // Fetch recent game attempts for stats
    const { data: attempts } = await adminClient
      .from('game_attempts')
      .select('user_id, score, accuracy_percentage, time_spent_seconds, completed');

    const statsMap: Record<string, { totalAccuracy: number; count: number; totalSeconds: number; gamesCompleted: number }> = {};
    for (const a of attempts || []) {
      if (!statsMap[a.user_id]) {
        statsMap[a.user_id] = { totalAccuracy: 0, count: 0, totalSeconds: 0, gamesCompleted: 0 };
      }
      statsMap[a.user_id].totalAccuracy += Number(a.accuracy_percentage) || 0;
      statsMap[a.user_id].totalSeconds += a.time_spent_seconds || 0;
      statsMap[a.user_id].count += 1;
      if (a.completed) statsMap[a.user_id].gamesCompleted += 1;
    }

    // Enrich classes with student objects
    const classesWithStudents = classes.map((c) => {
      const enrolledStudentIds = classStudents.filter((cs) => cs.class_id === c.id).map((cs) => cs.student_id);
      const students = enrolledStudentIds
        .map((sid) => {
          const p = profileMap.get(sid);
          if (!p) return null;
          const st = statsMap[sid];
          const avgAcc = st && st.count > 0 ? Math.round(st.totalAccuracy / st.count) : 0;
          return {
            id: p.id,
            name: p.full_name || 'Student',
            email: p.email || '',
            lastActive: p.last_seen_at,
            averageAccuracy: avgAcc,
            gamesCompleted: st ? st.gamesCompleted : 0,
            totalPlayTimeSeconds: st ? st.totalSeconds : 0,
          };
        })
        .filter(Boolean);

      return {
        ...c,
        students,
        studentCount: students.length,
      };
    });

    return NextResponse.json({
      ok: true,
      classes: classesWithStudents,
      isTeacherPreview: Boolean(isAdmin && previewTeacherId),
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

