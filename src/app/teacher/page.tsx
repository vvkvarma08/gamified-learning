'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  School,
  Users,
  Gamepad2,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  Plus,
  X,
  Target,
  FileText,
} from 'lucide-react';
import { Shell } from '@/components/shell';

interface ClassData {
  id: string;
  name: string;
  grade: number;
  section: string;
  code: string;
  students: Array<{
    id: string;
    name: string;
    email: string;
    lastActive: string | null;
    averageAccuracy: number;
    gamesCompleted: number;
    totalPlayTimeSeconds: number;
  }>;
}

interface GameAssignment {
  id: string;
  className: string;
  gameTitle: string;
  subjectKey: string;
  mode: 'learning' | 'challenge';
  difficulty: string;
  challenge_timer_seconds: number;
  target_score: number;
  target_accuracy: number;
  due_date: string | null;
  created_at: string;
}

export default function TeacherPortalPage() {
  const [classes, setClasses] = useState<ClassData[]>([]);
  const [assignments, setAssignments] = useState<GameAssignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  // Selected student for detailed report
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [studentReport, setStudentReport] = useState<any | null>(null);
  const [loadingReport, setLoadingReport] = useState(false);

  // New Assignment Modal
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignClassId, setAssignClassId] = useState('');
  const [assignGameId, setAssignGameId] = useState('maths-projectile');
  const [assignMode, setAssignMode] = useState<'learning' | 'challenge'>('challenge');
  const [assignDifficulty, setAssignDifficulty] = useState('medium');
  const [assignTimer, setAssignTimer] = useState(180);
  const [assignTargetAccuracy, setAssignTargetAccuracy] = useState(75);
  const [assignDueDate, setAssignDueDate] = useState('');
  const [isSubmittingAssign, setIsSubmittingAssign] = useState(false);

  const availableGames = [
    { id: 'maths-projectile', title: 'Maths 3D Trajectory Quest (Maths)' },
    { id: 'maths-number-escape', title: 'Number Escape 3D (Maths)' },
    { id: 'science-body-explorer', title: 'Human Body 3D Explorer (Science)' },
    { id: 'science-space-mission', title: 'Space Mission 3D Orbit (Science)' },
    { id: 'english-word-detective', title: 'Word Detective 3D (English)' },
    { id: 'english-story-adventure', title: 'Story Adventure 3D (English)' },
    { id: 'social-civ-builder', title: 'Civilization Builder 3D (Social Studies)' },
    { id: 'social-world-explorer', title: 'World Explorer 3D Globe (Social Studies)' },
    { id: 'cs-coding-robot', title: 'Coding Robot 3D Arena (Computer Science)' },
    { id: 'cs-circuit-master', title: 'Circuit Master 3D Lab (Computer Science)' },
  ];

  useEffect(() => {
    fetchTeacherData();
  }, []);

  async function fetchTeacherData() {
    setLoading(true);
    try {
      const [classesRes, assignRes] = await Promise.all([
        fetch('/api/teacher/classes'),
        fetch('/api/teacher/assignments'),
      ]);
      const classData = await classesRes.json();
      const assignData = await assignRes.json();

      if (classData.ok) {
        setClasses(classData.classes || []);
        if (classData.classes?.length > 0 && !assignClassId) {
          setAssignClassId(classData.classes[0].id);
        }
      }
      if (assignData.ok) {
        setAssignments(assignData.assignments || []);
      }
    } catch {} finally {
      setLoading(false);
    }
  }

  async function openStudentReport(studentId: string) {
    setSelectedStudentId(studentId);
    setLoadingReport(true);
    try {
      const res = await fetch(`/api/teacher/student-reports?studentId=${studentId}`);
      const data = await res.json();
      if (data.ok) {
        setStudentReport(data);
      }
    } catch {
      setStudentReport(null);
    } finally {
      setLoadingReport(false);
    }
  }

  async function handleCreateAssignment(e: React.FormEvent) {
    e.preventDefault();
    if (!assignClassId || !assignGameId) return;

    setIsSubmittingAssign(true);
    try {
      const res = await fetch('/api/teacher/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classId: assignClassId,
          gameId: assignGameId,
          mode: assignMode,
          difficulty: assignDifficulty,
          challengeTimerSeconds: assignMode === 'challenge' ? Number(assignTimer) : 0,
          targetAccuracy: Number(assignTargetAccuracy),
          dueDate: assignDueDate || undefined,
        }),
      });

      const data = await res.json();
      if (data.ok) {
        setNotice('New educational game challenge assigned successfully!');
        setShowAssignModal(false);
        fetchTeacherData();
      } else {
        alert(data.error || 'Failed to create assignment.');
      }
    } catch (err: any) {
      alert(err.message || 'Error creating assignment');
    } finally {
      setIsSubmittingAssign(false);
    }
  }

  return (
    <Shell>
      {/* Top Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 800, textTransform: 'uppercase', marginBottom: 6, background: '#ede9fe', color: '#6d28d9' }}>
            <School size={14} />
            <span>Teacher Management Dashboard</span>
          </div>
          <h1 className="page-title" style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>
            Educator Classroom & Student Progress
          </h1>
          <p className="subtle" style={{ margin: '4px 0 0', fontSize: 14 }}>
            Monitor student accuracy, track completion times, and assign interactive 3D learning challenges.
          </p>
        </div>

        <button
          onClick={() => setShowAssignModal(true)}
          className="button"
          style={{
            minHeight: 42,
            padding: '10px 18px',
            borderRadius: 12,
            background: '#6d28d9',
            borderColor: '#6d28d9',
            color: '#fff',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Plus size={16} />
          <span>Assign 3D Game Challenge</span>
        </button>
      </div>

      {notice && (
        <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: 14, padding: '12px 16px', marginBottom: 20, color: '#166534', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>✓ {notice}</span>
          <button onClick={() => setNotice('')} style={{ background: 'none', border: 'none', color: '#166534', cursor: 'pointer', fontWeight: 800 }}>✕</button>
        </div>
      )}

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20, marginBottom: 24 }}>
        {/* Classes & Assigned Students */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#0f172a' }}>
            Assigned Classes & Students
          </h2>

          {loading ? (
            <p style={{ color: '#64748b' }}>Loading classes...</p>
          ) : classes.length === 0 ? (
            <div className="card" style={{ padding: 24, borderRadius: 18, textAlign: 'center' }}>
              <p style={{ margin: 0, color: '#64748b' }}>No classes currently assigned to your account. Contact an administrator to link you to a classroom.</p>
            </div>
          ) : (
            classes.map((cls) => (
              <div key={cls.id} className="card" style={{ padding: 22, borderRadius: 18, border: '1.5px solid #e2e8f0', background: '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 800, margin: 0, color: '#0f172a' }}>{cls.name}</h3>
                    <span style={{ fontSize: 12, color: '#64748b' }}>Grade {cls.grade} - Section {cls.section} · Code: {cls.code}</span>
                  </div>
                  <span style={{ background: '#f1f5f9', color: '#475569', padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 800 }}>
                    {cls.students?.length || 0} Students
                  </span>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: '1.5px solid #f1f5f9', textAlign: 'left', color: '#64748b' }}>
                        <th style={{ padding: '8px 10px' }}>Student</th>
                        <th style={{ padding: '8px 10px' }}>Avg Accuracy</th>
                        <th style={{ padding: '8px 10px' }}>Games Done</th>
                        <th style={{ padding: '8px 10px', textAlign: 'right' }}>Report</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(cls.students || []).map((s) => (
                        <tr
                          key={s.id}
                          onClick={() => openStudentReport(s.id)}
                          style={{ borderBottom: '1px solid #f8fafc', cursor: 'pointer' }}
                        >
                          <td style={{ padding: '10px', fontWeight: 700, color: '#0f172a' }}>{s.name}</td>
                          <td style={{ padding: '10px', fontWeight: 700, color: s.averageAccuracy >= 75 ? '#16a34a' : '#d97706' }}>
                            {s.averageAccuracy}%
                          </td>
                          <td style={{ padding: '10px', color: '#0f172a' }}>{s.gamesCompleted}</td>
                          <td style={{ padding: '10px', textAlign: 'right' }}>
                            <span style={{ color: '#6d28d9', fontWeight: 700, fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                              <span>Inspect</span>
                              <ChevronRight size={14} />
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Live Game Assignments List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#0f172a' }}>
            Active Educational Assignments
          </h2>

          {assignments.length === 0 ? (
            <div className="card" style={{ padding: 24, borderRadius: 18, textAlign: 'center' }}>
              <p style={{ margin: 0, color: '#64748b' }}>No active assignments created yet. Click "Assign 3D Game Challenge" to assign one.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {assignments.map((a) => (
                <div key={a.id} className="card" style={{ padding: 18, borderRadius: 16, border: '1.5px solid #e2e8f0', background: '#fff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: '#6d28d9', textTransform: 'uppercase' }}>
                        {a.className} · {a.subjectKey}
                      </div>
                      <h4 style={{ fontSize: 15, fontWeight: 800, margin: '2px 0 0 0', color: '#0f172a' }}>{a.gameTitle}</h4>
                    </div>
                    <span style={{ padding: '3px 8px', borderRadius: 8, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', background: a.mode === 'challenge' ? '#fef3c7' : '#dcfce7', color: a.mode === 'challenge' ? '#b45309' : '#166534' }}>
                      {a.mode}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#64748b', flexWrap: 'wrap' }}>
                    <span>Target Accuracy: <strong>{a.target_accuracy}%</strong></span>
                    {a.mode === 'challenge' && <span>Timer: <strong>{a.challenge_timer_seconds}s</strong></span>}
                    {a.due_date && <span>Due: <strong>{new Date(a.due_date).toLocaleDateString()}</strong></span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detailed Student Performance Modal */}
      {selectedStudentId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'grid', placeItems: 'center', zIndex: 60, padding: 16 }}>
          <div style={{ background: '#ffffff', borderRadius: 24, padding: 28, maxWidth: 640, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: '#0f172a' }}>
                  {studentReport?.student?.full_name || 'Student'} Performance Report
                </h3>
                <span style={{ fontSize: 13, color: '#64748b' }}>{studentReport?.student?.email}</span>
              </div>
              <button onClick={() => setSelectedStudentId(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                <X size={20} />
              </button>
            </div>

            {loadingReport ? (
              <p style={{ textAlign: 'center', padding: 20, color: '#64748b' }}>Loading report metrics...</p>
            ) : studentReport ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {/* Metrics Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10 }}>
                  <div style={{ padding: 14, borderRadius: 14, background: '#f0fdf4', border: '1px solid #86efac', textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#166534' }}>{studentReport.metrics.averageAccuracy}%</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#15803d', marginTop: 2 }}>Avg Accuracy</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 14, background: '#fdf2f8', border: '1px solid #fbcfe8', textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#9d174d' }}>{studentReport.metrics.completedGames}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#be185d', marginTop: 2 }}>Games Completed</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 14, background: '#fffbeb', border: '1px solid #fde68a', textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#854d0e' }}>{studentReport.metrics.totalPlayTimeMinutes}m</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#92400e', marginTop: 2 }}>Play Time</div>
                  </div>
                </div>

                {/* 3D Game Attempts History */}
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 800, margin: '0 0 10px 0', color: '#0f172a' }}>Recent 3D Game Attempts</h4>
                  {studentReport.gameAttempts?.length === 0 ? (
                    <p style={{ fontSize: 13, color: '#94a3b8', fontStyle: 'italic' }}>No 3D games recorded yet.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {studentReport.gameAttempts.slice(0, 5).map((ga: any) => (
                        <div key={ga.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 13 }}>
                          <div>
                            <strong>{ga.game_id}</strong> · <span style={{ textTransform: 'capitalize' }}>{ga.mode}</span> ({ga.difficulty})
                            <div style={{ fontSize: 11, color: '#64748b' }}>Time: {ga.time_spent_seconds}s · Correct: {ga.correct_answers} · Incorrect: {ga.incorrect_answers}</div>
                          </div>
                          <div style={{ textAlign: 'right', fontWeight: 800, color: ga.accuracy_percentage >= 75 ? '#16a34a' : '#d97706' }}>
                            {ga.accuracy_percentage}% Accuracy
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* New Assignment Modal */}
      {showAssignModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'grid', placeItems: 'center', zIndex: 60, padding: 16 }}>
          <div style={{ background: '#ffffff', borderRadius: 24, padding: 28, maxWidth: 480, width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#0f172a' }}>
                Assign 3D Educational Game
              </h3>
              <button onClick={() => setShowAssignModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Class</label>
                <select
                  required
                  value={assignClassId}
                  onChange={(e) => setAssignClassId(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} (Grade {c.grade})</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>3D Educational Game</label>
                <select
                  required
                  value={assignGameId}
                  onChange={(e) => setAssignGameId(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                >
                  {availableGames.map((g) => (
                    <option key={g.id} value={g.id}>{g.title}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Mode</label>
                  <select
                    value={assignMode}
                    onChange={(e) => setAssignMode(e.target.value as any)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                  >
                    <option value="challenge">Challenge (Timed)</option>
                    <option value="learning">Learning (Untimed)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Difficulty</label>
                  <select
                    value={assignDifficulty}
                    onChange={(e) => setAssignDifficulty(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                  >
                    <option value="easy">Easy (Gentle Sprout)</option>
                    <option value="medium">Medium (Standard)</option>
                    <option value="hard">Hard (Mastery)</option>
                  </select>
                </div>
              </div>

              {assignMode === 'challenge' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Timer (Seconds)</label>
                    <input
                      type="number"
                      min={60}
                      max={600}
                      value={assignTimer}
                      onChange={(e) => setAssignTimer(Number(e.target.value))}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Target Accuracy (%)</label>
                    <input
                      type="number"
                      min={50}
                      max={100}
                      value={assignTargetAccuracy}
                      onChange={(e) => setAssignTargetAccuracy(Number(e.target.value))}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                    />
                  </div>
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Due Date (Optional)</label>
                <input
                  type="date"
                  value={assignDueDate}
                  onChange={(e) => setAssignDueDate(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 10 }}>
                <button
                  type="button"
                  onClick={() => setShowAssignModal(false)}
                  style={{ padding: '10px 18px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingAssign}
                  style={{ padding: '10px 20px', borderRadius: 10, border: 'none', background: '#6d28d9', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
                >
                  {isSubmittingAssign ? 'Assigning...' : 'Confirm Assignment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Shell>
  );
}

