'use client';

import { useState, useEffect } from 'react';
import {
  LogOut,
  Save,
  RotateCcw,
  Database,
  Check,
  User,
  School,
  Shield,
  Search,
  Filter,
  Clock,
  Sparkles,
  BarChart2,
  Calendar,
  AlertTriangle,
  X,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Shell } from '@/components/shell';
import { useStore, setProfile, resetDemoData, loadSampleData, type Grade, type Lang } from '@/lib/store';
import { browserSupabase } from '@/lib/supabase-browser';

type UserRole = 'student' | 'teacher' | 'admin';

interface StudentData {
  id: string;
  name: string;
  email: string;
  lastActive: string | null;
  totalActiveTime: string;
  totalActiveSeconds: number;
  modulesCompleted: number;
  averageQuizScore: number;
}

interface AdminUserRow {
  id: string;
  full_name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  last_seen_at: string | null;
  created_at: string;
  totalActiveHours: number;
  totalActiveSeconds: number;
}

interface ActivityItem {
  id: string;
  user_id: string;
  role: string;
  event_type: string;
  course_id?: string;
  module_id?: string;
  details?: any;
  created_at: string;
  userName?: string;
  userEmail?: string;
}

export default function ProfilePage() {
  const store = useStore();
  const [role, setRole] = useState<UserRole>('student');
  const [userEmail, setUserEmail] = useState(store.profile?.email || '');
  const [currentUserId, setCurrentUserId] = useState('');
  const [loadingRole, setLoadingRole] = useState(true);

  // Student profile state
  const [name, setName] = useState(store.profile?.name || 'Student');
  const [grade, setGrade] = useState<Grade>(store.profile?.grade || 6);
  const [parentEmail, setParentEmail] = useState(store.profile?.parentEmail || '');
  const [classCode, setClassCode] = useState(store.profile?.classCode || '');
  const [notice, setNotice] = useState('');

  // Teacher state
  const [students, setStudents] = useState<StudentData[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [selectedStudentForTimeline, setSelectedStudentForTimeline] = useState<StudentData | null>(null);
  const [studentActivity, setStudentActivity] = useState<ActivityItem[]>([]);
  const [loadingTimeline, setLoadingTimeline] = useState(false);

  // Admin state
  const [adminTab, setAdminTab] = useState<'users' | 'activity' | 'usage'>('users');
  const [adminUsers, setAdminUsers] = useState<AdminUserRow[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [userCategoryFilter, setUserCategoryFilter] = useState<'All' | 'student' | 'teacher'>('All');

  // Admin role change modal
  const [roleChangeTarget, setRoleChangeTarget] = useState<AdminUserRow | null>(null);
  const [targetNewRole, setTargetNewRole] = useState<'student' | 'teacher'>('student');
  const [changingRole, setChangingRole] = useState(false);

  // Admin activity feed state
  const [adminActivity, setAdminActivity] = useState<ActivityItem[]>([]);
  const [activityEventFilter, setActivityEventFilter] = useState('All');
  const [activitySearch, setActivitySearch] = useState('');
  const [loadingActivity, setLoadingActivity] = useState(false);

  // Admin usage chart state
  const [dailyUsage, setDailyUsage] = useState<{ date: string; activeHours: number }[]>([]);
  const [userUsage, setUserUsage] = useState<{ userId: string; name: string; role: string; activeHours: number }[]>([]);
  const [loadingUsage, setLoadingUsage] = useState(false);

  // Initial user & role detection
  useEffect(() => {
    async function detectUserRole() {
      const sb = browserSupabase();
      if (!sb) {
        setLoadingRole(false);
        return;
      }

      try {
        const { data: { user } } = await sb.auth.getUser();
        if (!user) {
          setLoadingRole(false);
          return;
        }

        setCurrentUserId(user.id);
        setUserEmail(user.email || '');

        const { data: profile } = await sb
          .from('profiles')
          .select('full_name, role, grade, parent_email, class_code')
          .eq('id', user.id)
          .maybeSingle();

        const detectedRole: UserRole = profile?.role || 'student';

        setRole(detectedRole);
        if (profile?.full_name) setName(profile.full_name);
        if (profile?.parent_email) setParentEmail(profile.parent_email);
        if (profile?.class_code) setClassCode(profile.class_code);
      } catch {
        // Fallback to student
      } finally {
        setLoadingRole(false);
      }
    }

    detectUserRole();
  }, []);

  // Load teacher data
  useEffect(() => {
    if (role === 'teacher' || role === 'admin') {
      fetchTeacherStudents();
    }
  }, [role]);

  // Load admin data when admin tab changes
  useEffect(() => {
    if (role === 'admin') {
      if (adminTab === 'users') fetchAdminUsers();
      else if (adminTab === 'activity') fetchAdminActivity();
      else if (adminTab === 'usage') fetchAdminUsage();
    }
  }, [role, adminTab]);

  async function fetchTeacherStudents() {
    setLoadingStudents(true);
    try {
      const res = await fetch('/api/teacher/students');
      const data = await res.json();
      if (data.ok) {
        setStudents(data.students || []);
      }
    } catch {
      // offline fallback
    } finally {
      setLoadingStudents(false);
    }
  }

  async function openStudentTimeline(s: StudentData) {
    setSelectedStudentForTimeline(s);
    setLoadingTimeline(true);
    try {
      const res = await fetch(`/api/teacher/student-activity?studentId=${s.id}`);
      const data = await res.json();
      if (data.ok) {
        setStudentActivity(data.activity || []);
      }
    } catch {
      setStudentActivity([]);
    } finally {
      setLoadingTimeline(false);
    }
  }

  async function fetchAdminUsers() {
    setLoadingUsers(true);
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (data.ok) {
        setAdminUsers(data.users || []);
      }
    } catch {
      // silent
    } finally {
      setLoadingUsers(false);
    }
  }

  async function fetchAdminActivity() {
    setLoadingActivity(true);
    try {
      const res = await fetch('/api/admin/activity');
      const data = await res.json();
      if (data.ok) {
        setAdminActivity(data.logs || []);
      }
    } catch {
      // silent
    } finally {
      setLoadingActivity(false);
    }
  }

  async function fetchAdminUsage() {
    setLoadingUsage(true);
    try {
      const res = await fetch('/api/admin/usage');
      const data = await res.json();
      if (data.ok) {
        setDailyUsage(data.dailyUsage || []);
        setUserUsage(data.userUsage || []);
      }
    } catch {
      // silent
    } finally {
      setLoadingUsage(false);
    }
  }

  async function handleConfirmRoleChange() {
    if (!roleChangeTarget) return;
    setChangingRole(true);
    try {
      const res = await fetch('/api/admin/change-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetUserId: roleChangeTarget.id,
          newRole: targetNewRole,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setNotice(`Role updated successfully: ${roleChangeTarget.full_name} is now a ${targetNewRole}.`);
        setRoleChangeTarget(null);
        fetchAdminUsers();
      } else {
        alert(data.error || 'Failed to update role');
      }
    } catch (err: any) {
      alert(err.message || 'Error updating role');
    } finally {
      setChangingRole(false);
    }
  }

  async function saveStudentProfile() {
    setProfile({
      name: name.trim() || 'Student',
      grade: 6,
      language: 'en',
      parentEmail: parentEmail.trim(),
      classCode: classCode.trim(),
    });
    setNotice('Profile updated successfully! Your learning settings are saved.');

    const sb = browserSupabase();
    if (sb) {
      try {
        const { data: { user } } = await sb.auth.getUser();
        if (user) {
          await sb.from('profiles').upsert({
            id: user.id,
            full_name: name.trim() || 'Student',
            parent_email: parentEmail.trim(),
            class_code: classCode.trim(),
            last_seen_at: new Date().toISOString(),
          });
        }
      } catch {
        // silent
      }
    }
  }

  async function logout() {
    try {
      const sb = browserSupabase();
      if (sb) await sb.auth.signOut();
    } catch {}
    window.location.href = '/auth';
  }

  return (
    <Shell>
      {/* Header with Role Badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 800, textTransform: 'uppercase', marginBottom: 6, background: role === 'admin' ? '#fee2e2' : role === 'teacher' ? '#ede9fe' : '#dcfce7', color: role === 'admin' ? '#b91c1c' : role === 'teacher' ? '#6d28d9' : '#166534' }}>
            {role === 'admin' ? <Shield size={14} /> : role === 'teacher' ? <School size={14} /> : <User size={14} />}
            <span>{role.toUpperCase()} PORTAL</span>
          </div>
          <h1 className="page-title" style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>
            {role === 'admin' ? 'School Administrator Dashboard' : role === 'teacher' ? 'Teacher Management Dashboard' : 'My Learning Profile'}
          </h1>
          <p className="subtle" style={{ margin: '4px 0 0', fontSize: 13 }}>
            {userEmail ? `Signed in as ${userEmail}` : 'Child-safe account'}
          </p>
        </div>

        <button
          onClick={logout}
          style={{
            minHeight: 40,
            padding: '8px 16px',
            borderRadius: 12,
            border: '1.5px solid #fee2e2',
            background: '#ffffff',
            color: '#b91c1c',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <LogOut size={15} />
          <span>Sign Out</span>
        </button>
      </div>

      {notice && (
        <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: 14, padding: '12px 16px', marginBottom: 20, color: '#166534', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>✓ {notice}</span>
          <button onClick={() => setNotice('')} style={{ background: 'none', border: 'none', color: '#166534', cursor: 'pointer', fontWeight: 800 }}>✕</button>
        </div>
      )}

      {/* =========================================================
          VIEW 1: ADMIN PROFILE DASHBOARD
         ========================================================= */}
      {role === 'admin' && (
        <div>
          {/* Admin Tabs */}
          <div
            role="tablist"
            style={{
              display: 'flex',
              gap: 8,
              background: '#ffffff',
              padding: 6,
              borderRadius: 14,
              border: '1.5px solid #e2e8f0',
              marginBottom: 24,
            }}
          >
            <button
              onClick={() => setAdminTab('users')}
              style={{
                flex: 1,
                minHeight: 44,
                padding: '8px 16px',
                borderRadius: 10,
                border: 'none',
                background: adminTab === 'users' ? '#fee2e2' : 'transparent',
                color: adminTab === 'users' ? '#991b1b' : '#475569',
                fontWeight: adminTab === 'users' ? 800 : 600,
                fontSize: 14,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <User size={16} />
              <span>Users Table</span>
            </button>

            <button
              onClick={() => setAdminTab('activity')}
              style={{
                flex: 1,
                minHeight: 44,
                padding: '8px 16px',
                borderRadius: 10,
                border: 'none',
                background: adminTab === 'activity' ? '#fee2e2' : 'transparent',
                color: adminTab === 'activity' ? '#991b1b' : '#475569',
                fontWeight: adminTab === 'activity' ? 800 : 600,
                fontSize: 14,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <Clock size={16} />
              <span>Activity Feed</span>
            </button>

            <button
              onClick={() => setAdminTab('usage')}
              style={{
                flex: 1,
                minHeight: 44,
                padding: '8px 16px',
                borderRadius: 10,
                border: 'none',
                background: adminTab === 'usage' ? '#fee2e2' : 'transparent',
                color: adminTab === 'usage' ? '#991b1b' : '#475569',
                fontWeight: adminTab === 'usage' ? 800 : 600,
                fontSize: 14,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <BarChart2 size={16} />
              <span>Website Usage</span>
            </button>
          </div>

          {/* TAB 1: USERS TABLE */}
          {adminTab === 'users' && (
            <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, maxWidth: 360 }}>
                  <Search size={16} color="#94a3b8" />
                  <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                  />
                </div>

                <div style={{ display: 'flex', gap: 6 }}>
                  {(['All', 'student', 'teacher'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setUserCategoryFilter(cat)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 10,
                        fontSize: 12,
                        fontWeight: 700,
                        border: userCategoryFilter === cat ? '2px solid #b91c1c' : '1px solid #cbd5e1',
                        background: userCategoryFilter === cat ? '#fee2e2' : '#ffffff',
                        color: userCategoryFilter === cat ? '#991b1b' : '#475569',
                        cursor: 'pointer',
                      }}
                    >
                      {cat === 'All' ? 'All Roles' : cat.charAt(0).toUpperCase() + cat.slice(1) + 's'}
                    </button>
                  ))}
                </div>
              </div>

              {loadingUsers ? (
                <p style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>Loading users...</p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#64748b' }}>
                        <th style={{ padding: '10px 12px' }}>Name</th>
                        <th style={{ padding: '10px 12px' }}>Email</th>
                        <th style={{ padding: '10px 12px' }}>Category</th>
                        <th style={{ padding: '10px 12px' }}>Last Active</th>
                        <th style={{ padding: '10px 12px' }}>Active Time</th>
                        <th style={{ padding: '10px 12px', textAlign: 'right' }}>Role Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminUsers
                        .filter((u) => {
                          const matchesCat = userCategoryFilter === 'All' || u.role === userCategoryFilter;
                          const q = userSearch.toLowerCase();
                          const matchesQuery = !q || u.full_name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q);
                          return matchesCat && matchesQuery;
                        })
                        .map((u) => {
                          const isSelf = u.id === currentUserId;
                          return (
                            <tr key={u.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                              <td style={{ padding: '12px', fontWeight: 700, color: '#0f172a' }}>{u.full_name || 'User'}</td>
                              <td style={{ padding: '12px', color: '#475569' }}>{u.email}</td>
                              <td style={{ padding: '12px' }}>
                                <span style={{ padding: '3px 8px', borderRadius: 8, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', background: u.role === 'admin' ? '#fee2e2' : u.role === 'teacher' ? '#ede9fe' : '#dcfce7', color: u.role === 'admin' ? '#b91c1c' : u.role === 'teacher' ? '#6d28d9' : '#166534' }}>
                                  {u.role}
                                </span>
                              </td>
                              <td style={{ padding: '12px', color: '#64748b' }}>
                                {u.last_seen_at ? new Date(u.last_seen_at).toLocaleDateString() : 'Never'}
                              </td>
                              <td style={{ padding: '12px', fontWeight: 600, color: '#0f172a' }}>
                                {u.totalActiveHours} hrs
                              </td>
                              <td style={{ padding: '12px', textAlign: 'right' }}>
                                {isSelf ? (
                                  <span style={{ fontSize: 11, color: '#94a3b8', fontStyle: 'italic' }}>Protected</span>
                                ) : (
                                  <button
                                    onClick={() => {
                                      setRoleChangeTarget(u);
                                      setTargetNewRole(u.role === 'student' ? 'teacher' : 'student');
                                    }}
                                    style={{
                                      padding: '6px 12px',
                                      borderRadius: 8,
                                      fontSize: 12,
                                      fontWeight: 700,
                                      border: '1.5px solid #cbd5e1',
                                      background: '#ffffff',
                                      color: '#334155',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    Change → {u.role === 'student' ? 'Teacher' : 'Student'}
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ACTIVITY FEED */}
          {adminTab === 'activity' && (
            <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
                <select
                  value={activityEventFilter}
                  onChange={(e) => setActivityEventFilter(e.target.value)}
                  style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                >
                  <option value="All">All Event Types</option>
                  <option value="login">Login</option>
                  <option value="page_view">Page View</option>
                  <option value="video_click">Video Watched</option>
                  <option value="notes_read">Notes Read</option>
                  <option value="game_played">Game Played</option>
                  <option value="quiz_attempt">Quiz Attempt</option>
                  <option value="quiz_passed">Quiz Passed</option>
                  <option value="role_changed">Role Changed</option>
                </select>

                <input
                  type="text"
                  placeholder="Filter by user name or email..."
                  value={activitySearch}
                  onChange={(e) => setActivitySearch(e.target.value)}
                  style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13, flex: 1, maxWidth: 320 }}
                />
              </div>

              {loadingActivity ? (
                <p style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>Loading activity logs...</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {adminActivity
                    .filter((a) => {
                      const matchesEvent = activityEventFilter === 'All' || a.event_type === activityEventFilter;
                      const q = activitySearch.toLowerCase();
                      const matchesSearch = !q || a.userName?.toLowerCase().includes(q) || a.userEmail?.toLowerCase().includes(q);
                      return matchesEvent && matchesSearch;
                    })
                    .map((item) => (
                      <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ fontSize: 18 }}>
                            {item.event_type === 'quiz_passed' ? '🌸' : item.event_type === 'quiz_attempt' ? '📝' : item.event_type === 'video_click' ? '💧' : item.event_type === 'game_played' ? '🎮' : item.event_type === 'role_changed' ? '🔄' : '📌'}
                          </span>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                              {item.userName} ({item.userEmail || item.role}) · <span style={{ color: '#0284c7' }}>{item.event_type}</span>
                            </div>
                            <div style={{ fontSize: 11, color: '#64748b' }}>
                              {item.module_id ? `Module: ${item.module_id}` : ''} {item.details ? JSON.stringify(item.details) : ''}
                            </div>
                          </div>
                        </div>
                        <div style={{ fontSize: 11, color: '#94a3b8' }}>
                          {new Date(item.created_at).toLocaleString()}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WEBSITE USAGE (RECHARTS) */}
          {adminTab === 'usage' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
                <h3 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 16px 0', color: '#0f172a' }}>
                  Daily Active Learning Hours (Past 7 Days)
                </h3>
                {loadingUsage ? (
                  <p style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>Loading usage telemetry...</p>
                ) : (
                  <div style={{ width: '100%', height: 260 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dailyUsage}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                        <YAxis stroke="#64748b" fontSize={12} unit="h" />
                        <Tooltip />
                        <Bar dataKey="activeHours" fill="#16a34a" radius={[6, 6, 0, 0]} name="Active Hours" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* Active Hours per User Table */}
              <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
                <h3 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 14px 0', color: '#0f172a' }}>
                  Active Time Leaderboard by User
                </h3>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#64748b' }}>
                        <th style={{ padding: '8px 12px' }}>User</th>
                        <th style={{ padding: '8px 12px' }}>Role</th>
                        <th style={{ padding: '8px 12px', textAlign: 'right' }}>Active Hours</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userUsage.map((u) => (
                        <tr key={u.userId} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '10px 12px', fontWeight: 700, color: '#0f172a' }}>{u.name}</td>
                          <td style={{ padding: '10px 12px' }}>
                            <span style={{ padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', background: '#f1f5f9' }}>
                              {u.role}
                            </span>
                          </td>
                          <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 700, color: '#16a34a' }}>
                            {u.activeHours} hrs
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Role Change Confirmation Dialog */}
          {roleChangeTarget && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'grid', placeItems: 'center', zIndex: 50, padding: 16 }}>
              <div style={{ background: '#ffffff', borderRadius: 20, padding: 24, maxWidth: 420, width: '100%', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <AlertTriangle size={24} color="#d97706" />
                  <h3 style={{ font: '800 18px Manrope', margin: 0, color: '#0f172a' }}>Confirm Role Modification</h3>
                </div>
                <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.5, margin: '0 0 20px 0' }}>
                  Are you sure you want to change <strong>{roleChangeTarget.full_name}</strong> ({roleChangeTarget.email}) from <strong>{roleChangeTarget.role}</strong> to <strong>{targetNewRole}</strong>?
                </p>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <button
                    onClick={() => setRoleChangeTarget(null)}
                    disabled={changingRole}
                    style={{ padding: '8px 16px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmRoleChange}
                    disabled={changingRole}
                    style={{ padding: '8px 18px', borderRadius: 10, border: 'none', background: '#b91c1c', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
                  >
                    {changingRole ? 'Updating...' : `Confirm: Make ${targetNewRole}`}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================
          VIEW 2: TEACHER PROFILE DASHBOARD ("My Students" Table)
         ========================================================= */}
      {role === 'teacher' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Teacher Own Summary */}
          <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #ede9fe', background: '#ffffff' }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 6px 0', color: '#5b21b6' }}>Teacher Overview</h3>
            <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>
              Welcome, Educator! Here you can monitor all assigned students, review their learning progress, and inspect detailed activity timelines.
            </p>
          </div>

          {/* "My Students" Table */}
          <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#ffffff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 4px 0', color: '#0f172a' }}>My Students</h2>
                <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>
                  Click on any student row to view their full activity timeline and quiz events.
                </p>
              </div>
              <span style={{ fontSize: 12, background: '#f1f5f9', padding: '4px 10px', borderRadius: 8, fontWeight: 700, color: '#475569' }}>
                {students.length} Students Active
              </span>
            </div>

            {loadingStudents ? (
              <p style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>Loading student accounts...</p>
            ) : students.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 10px', color: '#64748b' }}>
                <p style={{ fontSize: 14 }}>No student accounts registered yet.</p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#64748b' }}>
                      <th style={{ padding: '10px 12px' }}>Student Name</th>
                      <th style={{ padding: '10px 12px' }}>Email</th>
                      <th style={{ padding: '10px 12px' }}>Last Active</th>
                      <th style={{ padding: '10px 12px' }}>Total Active Time</th>
                      <th style={{ padding: '10px 12px' }}>Modules Bloomed</th>
                      <th style={{ padding: '10px 12px' }}>Avg Quiz Score</th>
                      <th style={{ padding: '10px 12px', textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s) => (
                      <tr
                        key={s.id}
                        onClick={() => openStudentTimeline(s)}
                        style={{ borderBottom: '1px solid #f1f5f9', cursor: 'pointer', transition: 'background 0.1s ease' }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                      >
                        <td style={{ padding: '12px', fontWeight: 700, color: '#0f172a' }}>{s.name}</td>
                        <td style={{ padding: '12px', color: '#475569' }}>{s.email}</td>
                        <td style={{ padding: '12px', color: '#64748b' }}>
                          {s.lastActive ? new Date(s.lastActive).toLocaleDateString() : 'Never'}
                        </td>
                        <td style={{ padding: '12px', fontWeight: 600, color: '#0f172a' }}>{s.totalActiveTime}</td>
                        <td style={{ padding: '12px' }}>
                          <span style={{ padding: '3px 8px', borderRadius: 8, background: '#dcfce7', color: '#166534', fontWeight: 700, fontSize: 12 }}>
                            🌸 {s.modulesCompleted} / 10
                          </span>
                        </td>
                        <td style={{ padding: '12px', fontWeight: 700, color: s.averageQuizScore >= 75 ? '#16a34a' : '#d97706' }}>
                          {s.averageQuizScore}%
                        </td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>
                          <span style={{ color: '#0284c7', fontWeight: 700, fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <span>Timeline</span>
                            <ChevronRight size={14} />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Student Activity Timeline Modal / Panel */}
          {selectedStudentForTimeline && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'grid', placeItems: 'center', zIndex: 50, padding: 16 }}>
              <div style={{ background: '#ffffff', borderRadius: 20, padding: 24, maxWidth: 540, width: '100%', maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: 12, marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#0f172a' }}>
                      {selectedStudentForTimeline.name}&apos;s Activity Timeline
                    </h3>
                    <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>
                      {selectedStudentForTimeline.email}
                    </p>
                  </div>
                  <button onClick={() => setSelectedStudentForTimeline(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                    <X size={20} />
                  </button>
                </div>

                <div style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {loadingTimeline ? (
                    <p style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>Loading timeline events...</p>
                  ) : studentActivity.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>No activity events recorded yet.</p>
                  ) : (
                    studentActivity.map((evt) => (
                      <div key={evt.id} style={{ padding: '10px 14px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                            {evt.event_type}
                          </div>
                          <div style={{ fontSize: 11, color: '#64748b' }}>
                            {evt.module_id ? `Module: ${evt.module_id}` : ''} {evt.details ? JSON.stringify(evt.details) : ''}
                          </div>
                        </div>
                        <div style={{ fontSize: 11, color: '#94a3b8' }}>
                          {new Date(evt.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================
          VIEW 3: STUDENT PROFILE (Own Details & Local Settings)
         ========================================================= */}
      {role === 'student' && (
        <div style={{ maxWidth: 540 }}>
          <div className="card" style={{ borderRadius: 20, padding: 24, border: '1.5px solid #edf0eb', background: '#fff', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={labelStyle}>Student Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
                placeholder="Student name"
              />
            </div>

            <div>
              <label style={labelStyle}>Parent Email (Optional for Progress Reports)</label>
              <input
                type="email"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
                style={inputStyle}
                placeholder="parent@example.com"
              />
            </div>

            <div>
              <label style={labelStyle}>Class Code (Optional)</label>
              <input
                type="text"
                value={classCode}
                onChange={(e) => setClassCode(e.target.value)}
                style={inputStyle}
                placeholder="e.g. GRADE6-SEC-A"
              />
            </div>

            <button
              onClick={saveStudentProfile}
              style={{
                minHeight: 46,
                padding: '10px 20px',
                borderRadius: 12,
                background: '#16a34a',
                color: '#ffffff',
                border: 'none',
                fontSize: 14,
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                marginTop: 6,
              }}
            >
              <Save size={16} />
              <span>Save Learning Settings</span>
            </button>
          </div>

          {/* Sample Demo Data Controls */}
          <div className="card" style={{ borderRadius: 20, padding: 20, border: '1px solid #e2e8f0', background: '#f8fafc', marginTop: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 800, margin: '0 0 10px 0', color: '#334155' }}>
              Offline Garden Data Controls
            </h3>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  loadSampleData();
                  setNotice('Sample garden demo data loaded.');
                }}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 12,
                  fontWeight: 700,
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: 'pointer',
                  color: '#0f172a',
                }}
              >
                Load Sample Data
              </button>
              <button
                onClick={() => {
                  resetDemoData();
                  setNotice('All progress reset to zero.');
                }}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 12,
                  fontWeight: 700,
                  border: '1px solid #fecaca',
                  background: '#ffffff',
                  cursor: 'pointer',
                  color: '#dc2626',
                }}
              >
                Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  fontWeight: 700,
  color: '#334155',
  marginBottom: 6,
};

const inputStyle: React.CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '12px 14px',
  borderRadius: 12,
  border: '1.5px solid #cbd5e1',
  fontSize: 14,
  fontFamily: 'inherit',
  color: '#0f172a',
  outline: 'none',
  background: '#ffffff',
};
