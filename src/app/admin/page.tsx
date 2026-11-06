'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Shield,
  Users,
  School,
  Gamepad2,
  BarChart2,
  Eye,
  Check,
  Search,
  Plus,
  Clock,
  ExternalLink,
  ChevronRight,
  LogOut,
  Sparkles,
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
import { browserSupabase } from '@/lib/supabase-browser';

type AdminTab = 'users' | 'classes' | 'games' | 'analytics' | 'teacher_preview';

interface UserRow {
  id: string;
  full_name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  teacher_status?: string;
  last_seen_at: string | null;
  created_at: string;
  totalActiveHours: number;
}

interface ClassItem {
  id: string;
  name: string;
  grade: number;
  section: string;
  code: string;
  teachers: Array<{ id: string; full_name: string; email: string }>;
  studentCount: number;
}

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<AdminTab>('users');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);

  // Users Management
  const [users, setUsers] = useState<UserRow[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'All' | 'student' | 'teacher'>('All');
  const [promoteEmail, setPromoteEmail] = useState('');
  const [isPromoting, setIsPromoting] = useState(false);

  // Classes & Assignments
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [availableTeachers, setAvailableTeachers] = useState<Array<{ id: string; full_name: string; email: string }>>([]);
  const [newClassName, setNewClassName] = useState('');
  const [newClassGrade, setNewClassGrade] = useState(6);
  const [newClassSection, setNewClassSection] = useState('A');
  const [newClassTeacherId, setNewClassTeacherId] = useState('');
  const [isCreatingClass, setIsCreatingClass] = useState(false);

  // Analytics & Usage
  const [dailyUsage, setDailyUsage] = useState<{ date: string; activeHours: number }[]>([]);
  const [recentLogs, setRecentLogs] = useState<any[]>([]);

  // Teacher Preview Mode
  const [previewTeacherId, setPreviewTeacherId] = useState<string>('');
  const [previewClasses, setPreviewClasses] = useState<any[]>([]);
  const [loadingPreview, setLoadingPreview] = useState(false);

  useEffect(() => {
    fetchUsers();
    fetchClasses();
  }, []);

  useEffect(() => {
    if (tab === 'analytics') {
      fetchAnalytics();
    }
  }, [tab]);

  useEffect(() => {
    if (tab === 'teacher_preview' && previewTeacherId) {
      loadTeacherPreview(previewTeacherId);
    }
  }, [tab, previewTeacherId]);

  async function fetchUsers() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (data.ok) {
        setUsers(data.users || []);
      }
    } catch {
      // offline fallback
    } finally {
      setLoading(false);
    }
  }

  async function fetchClasses() {
    try {
      const res = await fetch('/api/admin/classes');
      const data = await res.json();
      if (data.ok) {
        setClasses(data.classes || []);
        setAvailableTeachers(data.availableTeachers || []);
        if (data.availableTeachers?.length > 0 && !previewTeacherId) {
          setPreviewTeacherId(data.availableTeachers[0].id);
        }
      }
    } catch {}
  }

  async function fetchAnalytics() {
    try {
      const [usageRes, activityRes] = await Promise.all([
        fetch('/api/admin/usage'),
        fetch('/api/admin/activity'),
      ]);
      const usageData = await usageRes.json();
      const activityData = await activityRes.json();
      if (usageData.ok) setDailyUsage(usageData.dailyUsage || []);
      if (activityData.ok) setRecentLogs(activityData.logs || []);
    } catch {}
  }

  async function handlePromoteUser(targetEmail?: string, targetId?: string) {
    const emailToPromote = (targetEmail || promoteEmail).trim().toLowerCase();
    if (!emailToPromote && !targetId) return;

    setIsPromoting(true);
    try {
      const res = await fetch('/api/admin/promote-teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailToPromote, targetUserId: targetId }),
      });
      const data = await res.json();
      if (data.ok) {
        setNotice(data.message);
        setPromoteEmail('');
        fetchUsers();
        fetchClasses();
      } else {
        alert(data.error || 'Failed to promote user to teacher.');
      }
    } catch (err: any) {
      alert(err.message || 'Error promoting user');
    } finally {
      setIsPromoting(false);
    }
  }

  async function handleCreateClass(e: React.FormEvent) {
    e.preventDefault();
    if (!newClassName.trim()) return;

    setIsCreatingClass(true);
    try {
      const res = await fetch('/api/admin/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newClassName.trim(),
          grade: newClassGrade,
          section: newClassSection,
          teacherId: newClassTeacherId || undefined,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setNotice(`Class "${newClassName}" created successfully!`);
        setNewClassName('');
        setNewClassTeacherId('');
        fetchClasses();
      } else {
        alert(data.error || 'Failed to create class.');
      }
    } catch (err: any) {
      alert(err.message || 'Error creating class');
    } finally {
      setIsCreatingClassClass: false;
      setIsCreatingClass(false);
    }
  }

  async function handleAssignTeacherToClass(classId: string, teacherId: string) {
    try {
      const res = await fetch('/api/admin/classes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ classId, teacherId, action: 'assign' }),
      });
      if (res.ok) {
        setNotice('Teacher assigned to class successfully!');
        fetchClasses();
      }
    } catch {}
  }

  async function loadTeacherPreview(teacherId: string) {
    setLoadingPreview(true);
    try {
      const res = await fetch(`/api/teacher/classes?teacherId=${teacherId}`);
      const data = await res.json();
      if (data.ok) {
        setPreviewClasses(data.classes || []);
      }
    } catch {
      setPreviewClasses([]);
    } finally {
      setLoadingPreview(false);
    }
  }

  return (
    <Shell>
      {/* Top Banner with Admin Badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 800, textTransform: 'uppercase', marginBottom: 6, background: '#fee2e2', color: '#b91c1c' }}>
            <Shield size={14} />
            <span>School Administrator Portal</span>
          </div>
          <h1 className="page-title" style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>
            Platform Control & School Management
          </h1>
          <p className="subtle" style={{ margin: '4px 0 0', fontSize: 14 }}>
            Approve teacher permissions, organize class cohorts, monitor telemetry and preview teacher views.
          </p>
        </div>

        <Link
          href="/teacher"
          className="button"
          style={{
            minHeight: 40,
            padding: '8px 16px',
            borderRadius: 12,
            background: '#f8fafc',
            border: '1.5px solid #cbd5e1',
            color: '#334155',
            fontSize: 13,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <School size={16} />
          <span>Switch to Teacher Portal</span>
        </Link>
      </div>

      {notice && (
        <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: 14, padding: '12px 16px', marginBottom: 20, color: '#166534', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>✓ {notice}</span>
          <button onClick={() => setNotice('')} style={{ background: 'none', border: 'none', color: '#166534', cursor: 'pointer', fontWeight: 800 }}>✕</button>
        </div>
      )}

      {/* Navigation Tabs */}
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
          overflowX: 'auto',
        }}
      >
        <button
          onClick={() => setTab('users')}
          style={{
            flex: 1,
            minHeight: 44,
            padding: '8px 16px',
            borderRadius: 10,
            border: 'none',
            background: tab === 'users' ? '#fee2e2' : 'transparent',
            color: tab === 'users' ? '#991b1b' : '#475569',
            fontWeight: tab === 'users' ? 800 : 600,
            fontSize: 13,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            whiteSpace: 'nowrap',
          }}
        >
          <Users size={16} />
          <span>User & Teacher Approvals</span>
        </button>

        <button
          onClick={() => setTab('classes')}
          style={{
            flex: 1,
            minHeight: 44,
            padding: '8px 16px',
            borderRadius: 10,
            border: 'none',
            background: tab === 'classes' ? '#fee2e2' : 'transparent',
            color: tab === 'classes' ? '#991b1b' : '#475569',
            fontWeight: tab === 'classes' ? 800 : 600,
            fontSize: 13,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            whiteSpace: 'nowrap',
          }}
        >
          <School size={16} />
          <span>Classes & Teachers</span>
        </button>

        <button
          onClick={() => setTab('teacher_preview')}
          style={{
            flex: 1,
            minHeight: 44,
            padding: '8px 16px',
            borderRadius: 10,
            border: 'none',
            background: tab === 'teacher_preview' ? '#fee2e2' : 'transparent',
            color: tab === 'teacher_preview' ? '#991b1b' : '#475569',
            fontWeight: tab === 'teacher_preview' ? 800 : 600,
            fontSize: 13,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            whiteSpace: 'nowrap',
          }}
        >
          <Eye size={16} />
          <span>Teacher Preview Mode 🛡️</span>
        </button>

        <button
          onClick={() => setTab('games')}
          style={{
            flex: 1,
            minHeight: 44,
            padding: '8px 16px',
            borderRadius: 10,
            border: 'none',
            background: tab === 'games' ? '#fee2e2' : 'transparent',
            color: tab === 'games' ? '#991b1b' : '#475569',
            fontWeight: tab === 'games' ? 800 : 600,
            fontSize: 13,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            whiteSpace: 'nowrap',
          }}
        >
          <Gamepad2 size={16} />
          <span>3D Games Catalog</span>
        </button>

        <button
          onClick={() => setTab('analytics')}
          style={{
            flex: 1,
            minHeight: 44,
            padding: '8px 16px',
            borderRadius: 10,
            border: 'none',
            background: tab === 'analytics' ? '#fee2e2' : 'transparent',
            color: tab === 'analytics' ? '#991b1b' : '#475569',
            fontWeight: tab === 'analytics' ? 800 : 600,
            fontSize: 13,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            whiteSpace: 'nowrap',
          }}
        >
          <BarChart2 size={16} />
          <span>Platform Analytics</span>
        </button>
      </div>

      {/* =========================================================
          TAB 1: USERS & TEACHER APPROVALS
         ========================================================= */}
      {tab === 'users' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Quick Promote Form */}
          <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 8px 0', color: '#0f172a' }}>
              Promote Student Account to Teacher
            </h3>
            <p style={{ margin: '0 0 16px 0', fontSize: 13, color: '#64748b' }}>
              Enter the registered email of any student account. They will be promoted to Teacher while retaining their existing email and password.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <input
                type="email"
                placeholder="teacher-applicant@school.org"
                value={promoteEmail}
                onChange={(e) => setPromoteEmail(e.target.value)}
                style={{ flex: 1, minWidth: 260, padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
              />
              <button
                onClick={() => handlePromoteUser()}
                disabled={isPromoting || !promoteEmail.trim()}
                className="button"
                style={{
                  minHeight: 42,
                  padding: '10px 20px',
                  borderRadius: 10,
                  background: '#b91c1c',
                  borderColor: '#b91c1c',
                  color: '#fff',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {isPromoting ? 'Promoting...' : 'Promote to Teacher 🎓'}
              </button>
            </div>
          </div>

          {/* Users Table */}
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
                    onClick={() => setRoleFilter(cat)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      fontSize: 12,
                      fontWeight: 700,
                      border: roleFilter === cat ? '2px solid #b91c1c' : '1px solid #cbd5e1',
                      background: roleFilter === cat ? '#fee2e2' : '#ffffff',
                      color: roleFilter === cat ? '#991b1b' : '#475569',
                      cursor: 'pointer',
                    }}
                  >
                    {cat === 'All' ? 'All Roles' : cat.charAt(0).toUpperCase() + cat.slice(1) + 's'}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <p style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>Loading users...</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#64748b' }}>
                      <th style={{ padding: '10px 12px' }}>Name</th>
                      <th style={{ padding: '10px 12px' }}>Email</th>
                      <th style={{ padding: '10px 12px' }}>Role</th>
                      <th style={{ padding: '10px 12px' }}>Status</th>
                      <th style={{ padding: '10px 12px' }}>Last Active</th>
                      <th style={{ padding: '10px 12px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users
                      .filter((u) => {
                        const matchesCat = roleFilter === 'All' || u.role === roleFilter;
                        const q = userSearch.toLowerCase();
                        const matchesQ = !q || u.full_name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q);
                        return matchesCat && matchesQ;
                      })
                      .map((u) => (
                        <tr key={u.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '12px', fontWeight: 700, color: '#0f172a' }}>{u.full_name || 'User'}</td>
                          <td style={{ padding: '12px', color: '#475569' }}>{u.email}</td>
                          <td style={{ padding: '12px' }}>
                            <span style={{ padding: '3px 8px', borderRadius: 8, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', background: u.role === 'admin' ? '#fee2e2' : u.role === 'teacher' ? '#ede9fe' : '#dcfce7', color: u.role === 'admin' ? '#b91c1c' : u.role === 'teacher' ? '#6d28d9' : '#166534' }}>
                              {u.role}
                            </span>
                          </td>
                          <td style={{ padding: '12px' }}>
                            <span style={{ fontSize: 12, color: '#64748b' }}>
                              {u.role === 'teacher' ? '✓ Approved Educator' : 'Standard Account'}
                            </span>
                          </td>
                          <td style={{ padding: '12px', color: '#64748b' }}>
                            {u.last_seen_at ? new Date(u.last_seen_at).toLocaleDateString() : 'Never'}
                          </td>
                          <td style={{ padding: '12px', textAlign: 'right' }}>
                            {u.role === 'student' ? (
                              <button
                                onClick={() => handlePromoteUser(u.email, u.id)}
                                style={{
                                  padding: '6px 12px',
                                  borderRadius: 8,
                                  fontSize: 12,
                                  fontWeight: 700,
                                  border: '1.5px solid #8b5cf6',
                                  background: '#ede9fe',
                                  color: '#6d28d9',
                                  cursor: 'pointer',
                                }}
                              >
                                Approve as Teacher
                              </button>
                            ) : u.role === 'teacher' ? (
                              <span style={{ fontSize: 12, color: '#16a34a', fontWeight: 700 }}>Active Teacher</span>
                            ) : (
                              <span style={{ fontSize: 12, color: '#94a3b8', fontStyle: 'italic' }}>Administrator</span>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 2: CLASSES & TEACHER ASSIGNMENTS
         ========================================================= */}
      {tab === 'classes' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Create Class Card */}
          <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 14px 0', color: '#0f172a' }}>
              Create New School Class
            </h3>
            <form onSubmit={handleCreateClass} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Class Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grade 6 Discovery"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Grade</label>
                <select
                  value={newClassGrade}
                  onChange={(e) => setNewClassGrade(Number(e.target.value))}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                >
                  <option value={5}>Grade 5</option>
                  <option value={6}>Grade 6</option>
                  <option value={7}>Grade 7</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Section</label>
                <input
                  type="text"
                  value={newClassSection}
                  onChange={(e) => setNewClassSection(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Assign Lead Teacher</label>
                <select
                  value={newClassTeacherId}
                  onChange={(e) => setNewClassTeacherId(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                >
                  <option value="">-- Choose Teacher --</option>
                  {availableTeachers.map((t) => (
                    <option key={t.id} value={t.id}>{t.full_name || t.email}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button
                  type="submit"
                  disabled={isCreatingClass}
                  className="button"
                  style={{
                    minHeight: 38,
                    width: '100%',
                    borderRadius: 10,
                    background: '#16a34a',
                    borderColor: '#16a34a',
                    color: '#fff',
                    fontSize: 13,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <Plus size={15} />
                  <span>{isCreatingClass ? 'Creating...' : 'Create Class'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Classes Table */}
          <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 16px 0', color: '#0f172a' }}>
              Active Classes Roster & Assigned Teachers
            </h3>

            {classes.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#64748b', padding: 20 }}>No classes created yet. Use the form above to add your first class.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0', textAlign: 'left', color: '#64748b' }}>
                      <th style={{ padding: '10px 12px' }}>Class Name</th>
                      <th style={{ padding: '10px 12px' }}>Grade & Section</th>
                      <th style={{ padding: '10px 12px' }}>Class Code</th>
                      <th style={{ padding: '10px 12px' }}>Assigned Teachers</th>
                      <th style={{ padding: '10px 12px' }}>Students</th>
                      <th style={{ padding: '10px 12px', textAlign: 'right' }}>Assign Teacher</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classes.map((c) => (
                      <tr key={c.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '12px', fontWeight: 700, color: '#0f172a' }}>{c.name}</td>
                        <td style={{ padding: '12px', color: '#475569' }}>Grade {c.grade} - Section {c.section}</td>
                        <td style={{ padding: '12px' }}>
                          <code style={{ background: '#f1f5f9', padding: '2px 6px', borderRadius: 6, fontWeight: 800 }}>{c.code}</code>
                        </td>
                        <td style={{ padding: '12px' }}>
                          {c.teachers && c.teachers.length > 0 ? (
                            c.teachers.map((t) => (
                              <span key={t.id} style={{ display: 'inline-block', background: '#ede9fe', color: '#6d28d9', padding: '2px 8px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginRight: 6 }}>
                                {t.full_name || t.email}
                              </span>
                            ))
                          ) : (
                            <span style={{ color: '#d97706', fontSize: 12, fontStyle: 'italic' }}>Unassigned</span>
                          )}
                        </td>
                        <td style={{ padding: '12px', fontWeight: 700, color: '#0f172a' }}>
                          {c.studentCount} students
                        </td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>
                          <select
                            onChange={(e) => {
                              if (e.target.value) handleAssignTeacherToClass(c.id, e.target.value);
                            }}
                            defaultValue=""
                            style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 12 }}
                          >
                            <option value="">+ Assign Teacher</option>
                            {availableTeachers.map((t) => (
                              <option key={t.id} value={t.id}>{t.full_name || t.email}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 3: SECURE TEACHER-DASHBOARD PREVIEW FEATURE
         ========================================================= */}
      {tab === 'teacher_preview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ padding: 22, borderRadius: 18, border: '2px solid #8b5cf6', background: '#faf5ff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px', borderRadius: 8, background: '#ede9fe', color: '#6d28d9', fontSize: 12, fontWeight: 800 }}>
                  <Eye size={14} />
                  <span>SECURE ADMINISTRATOR PREVIEW</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, margin: '6px 0 2px 0', color: '#581c87' }}>
                  Live Teacher Portal Perspective
                </h3>
                <p style={{ margin: 0, fontSize: 13, color: '#7e22ce' }}>
                  Inspect exactly what a specific educator sees: assigned classes, student completion, and assignments.
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 700, color: '#581c87' }}>Select Teacher:</label>
                <select
                  value={previewTeacherId}
                  onChange={(e) => setPreviewTeacherId(e.target.value)}
                  style={{ padding: '8px 12px', borderRadius: 10, border: '1.5px solid #a855f7', background: '#fff', fontSize: 13, fontWeight: 700 }}
                >
                  {availableTeachers.map((t) => (
                    <option key={t.id} value={t.id}>{t.full_name || t.email}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Render Preview of Teacher Classes */}
          {loadingPreview ? (
            <p style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>Loading educator perspective...</p>
          ) : previewClasses.length === 0 ? (
            <div className="card" style={{ padding: 30, textAlign: 'center', borderRadius: 18 }}>
              <p style={{ margin: 0, color: '#64748b' }}>No classes currently assigned to this educator.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {previewClasses.map((cls) => (
                <div key={cls.id} className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <div>
                      <h4 style={{ fontSize: 16, fontWeight: 800, margin: 0, color: '#0f172a' }}>{cls.name}</h4>
                      <span style={{ fontSize: 12, color: '#64748b' }}>Grade {cls.grade} - Section {cls.section} · Code: {cls.code}</span>
                    </div>
                    <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: 10, fontSize: 12, fontWeight: 800 }}>
                      {cls.students?.length || 0} Students Enrolled
                    </span>
                  </div>

                  {cls.students && cls.students.length > 0 ? (
                    <div style={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                        <thead>
                          <tr style={{ borderBottom: '1.5px solid #f1f5f9', textAlign: 'left', color: '#64748b' }}>
                            <th style={{ padding: '8px 10px' }}>Student</th>
                            <th style={{ padding: '8px 10px' }}>Email</th>
                            <th style={{ padding: '8px 10px' }}>Avg Accuracy</th>
                            <th style={{ padding: '8px 10px' }}>Games Completed</th>
                          </tr>
                        </thead>
                        <tbody>
                          {cls.students.map((s: any) => (
                            <tr key={s.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                              <td style={{ padding: '10px', fontWeight: 700, color: '#0f172a' }}>{s.name}</td>
                              <td style={{ padding: '10px', color: '#475569' }}>{s.email}</td>
                              <td style={{ padding: '10px', fontWeight: 700, color: s.averageAccuracy >= 75 ? '#16a34a' : '#d97706' }}>
                                {s.averageAccuracy}%
                              </td>
                              <td style={{ padding: '10px', color: '#0f172a' }}>{s.gamesCompleted}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p style={{ margin: 0, fontSize: 13, color: '#94a3b8', fontStyle: 'italic' }}>No students enrolled in this class yet.</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =========================================================
          TAB 4: 3D EDUCATIONAL GAMES CATALOG
         ========================================================= */}
      {tab === 'games' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 18 }}>
          {[
            { id: 'maths-projectile', subject: 'Mathematics', title: 'Maths 3D Trajectory Quest', type: '3D Physics Projectile', icon: '📐', desc: 'Angle & velocity projectile calculation to hit math target equations.' },
            { id: 'maths-number-escape', subject: 'Mathematics', title: 'Number Escape 3D', type: '3D Maze & Platformer', icon: '🔢', desc: 'Solve mathematical locks, prime factors, and fractions to escape rooms.' },
            { id: 'science-body-explorer', subject: 'Science', title: 'Human Body 3D Explorer', type: '3D Anatomical Navigation', icon: '🔬', desc: 'Interactive 3D organ, cell, and skeletal navigation with physiology challenges.' },
            { id: 'science-space-mission', subject: 'Science', title: 'Space Mission 3D Orbit', type: '3D Planetary Physics', icon: '🪐', desc: 'Planetary gravity physics and orbital space exploration challenges.' },
            { id: 'english-word-detective', subject: 'English', title: 'Word Detective 3D', type: '3D Mystery Exploration', icon: '🔍', desc: 'Explore mystery rooms inspecting clues, syntax, vocabulary, and grammar.' },
            { id: 'english-story-adventure', subject: 'English', title: 'Story Adventure 3D', type: '3D Narrative Quest', icon: '📖', desc: 'Storybook quest where reading comprehension choices steer new paths.' },
            { id: 'social-civ-builder', subject: 'Social Studies', title: 'Civilization Builder 3D', type: '3D Isometric Simulation', icon: '🏛️', desc: 'Historical era building resource management with civics milestones.' },
            { id: 'social-world-explorer', subject: 'Social Studies', title: 'World Explorer 3D Globe', type: 'Interactive 3D Globe', icon: '🌍', desc: 'Spin and navigate 3D Earth discovering geography, climates, and cultures.' },
            { id: 'cs-coding-robot', subject: 'Computer Science', title: 'Coding Robot 3D Arena', type: '3D Algorithmic Grid', icon: '🤖', desc: 'Issue sequence commands, loops, and conditions to a friendly robot.' },
            { id: 'cs-circuit-master', subject: 'Computer Science', title: 'Circuit Master 3D Lab', type: '3D Interactive Breadboard', icon: '⚡', desc: 'Connect logic gates, power rails, and interactive electronic components.' },
          ].map((game) => (
            <div key={game.id} className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontSize: 28 }}>{game.icon}</span>
                  <span style={{ fontSize: 11, fontWeight: 800, padding: '3px 8px', borderRadius: 8, background: '#f1f5f9', color: '#475569', textTransform: 'uppercase' }}>
                    {game.subject}
                  </span>
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 6px 0', color: '#0f172a' }}>{game.title}</h4>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#0284c7', marginBottom: 8 }}>{game.type}</div>
                <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.5 }}>{game.desc}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#16a34a' }}>3 Stages · Timed/Untimed</span>
                <span style={{ fontSize: 11, background: '#dcfce7', color: '#166534', padding: '2px 8px', borderRadius: 6, fontWeight: 800 }}>Ready</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =========================================================
          TAB 5: PLATFORM ANALYTICS
         ========================================================= */}
      {tab === 'analytics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 16px 0', color: '#0f172a' }}>
              Daily Active Learning Hours Across All Users
            </h3>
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
          </div>
        </div>
      )}
    </Shell>
  );
}

