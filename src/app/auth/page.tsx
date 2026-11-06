'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Shield, GraduationCap, School, User, Lock, Mail, ArrowRight } from 'lucide-react';
import { browserSupabase } from '@/lib/supabase-browser';

export type UserRole = 'admin' | 'teacher' | 'student';

function safeNext(value: string | null) {
  return value && value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')
    ? value
    : '/courses';
}

function authMessage(error: unknown) {
  const message = error instanceof Error ? error.message : 'Authentication failed. Please try again.';
  if (/already registered|user already exists|email.*exists/i.test(message)) {
    return 'An account with this email already exists. Sign in instead or use a different email.';
  }
  if (/invalid login credentials/i.test(message)) {
    return 'The email or password is incorrect. Check your details and try again.';
  }
  if (/email not confirmed/i.test(message)) {
    return 'Please confirm your email using the link sent to your inbox before signing in.';
  }
  if (/provider.*not enabled|unsupported provider|google/i.test(message)) {
    return 'Google sign-in is not enabled for this Supabase project.';
  }
  return message;
}

export default function AuthPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reason = params.get('error');
    if (reason === 'oauth') setMessage('Google sign-in could not be completed. Check provider settings.');
    else if (reason === 'confirmation') setMessage('Your email is not confirmed yet. Open the confirmation link we sent, then sign in.');
    else if (reason === 'configuration') setMessage('Authentication is not configured. Add Supabase URL and anon key.');
    else if (reason === 'admin_required') setMessage('Access denied: Administrator privileges are required for that page.');
    else if (reason === 'teacher_required') setMessage('Access denied: Teacher or Administrator privileges are required for that page.');
  }, []);

  // When switching to Admin, force sign-in only (no public sign-up for admin)
  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setMessage('');
    setSuccessMessage('');
    if (role === 'admin') {
      setSignup(false);
    }
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    setSuccessMessage('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setMessage('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setMessage('Your password must be at least 6 characters long.');
      return;
    }
    if (signup && selectedRole !== 'admin') {
      if (!name.trim()) {
        setMessage('Please enter your full name to create an account.');
        return;
      }
    }

    setBusy(true);
    const supabase = browserSupabase();
    if (!supabase) {
      setMessage('Supabase connection is not configured. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
      setBusy(false);
      return;
    }

    try {
      if (signup && selectedRole !== 'admin') {
        // Teacher / Student Sign Up
        const { data, error } = await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            data: {
              full_name: name.trim(),
              requested_role: selectedRole,
            },
          },
        });
        if (error) throw error;

        if (!data.session) {
          setSuccessMessage(
            selectedRole === 'teacher'
              ? 'Teacher account registered! Check your email to confirm. An admin will review and approve your teacher permissions.'
              : 'Account registered! Please check your email to confirm your address, then sign in.'
          );
          setSignup(false);
          setBusy(false);
          return;
        }

        // If email confirmation is disabled and session exists immediately
        window.location.assign('/courses');
        return;
      }

      // Sign In Flow (Admin, Teacher, Student)
      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      if (error) throw error;
      if (!data.user) throw new Error('Sign-in did not return a valid user session.');

      // Server-side DB Role Enforcement: Fetch actual role from DB
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .maybeSingle();

      const actualRole: UserRole = profile?.role || 'student';

      // Verify that selected tab matches the database role
      if (selectedRole === 'admin') {
        if (actualRole !== 'admin') {
          await supabase.auth.signOut();
          throw new Error('Access denied: This account does not have Administrator privileges. Please sign in via the Student or Teacher tab.');
        }
      } else if (selectedRole === 'teacher') {
        if (actualRole !== 'teacher' && actualRole !== 'admin') {
          await supabase.auth.signOut();
          throw new Error('Access denied: This account is registered as a Student. Only an administrator can promote an account to Teacher.');
        }
      } else if (selectedRole === 'student') {
        if (actualRole === 'teacher') {
          await supabase.auth.signOut();
          throw new Error('This account is registered as a Teacher. Please select the Teacher tab to sign in.');
        } else if (actualRole === 'admin') {
          await supabase.auth.signOut();
          throw new Error('This account has Administrator privileges. Please select the Admin tab to sign in.');
        }
      }

      // Log login event in activity_log
      try {
        await supabase
          .from('activity_log')
          .insert({
            user_id: data.user.id,
            role: actualRole,
            event_type: 'login',
            details: { client: 'web', tab_selected: selectedRole },
          });
      } catch {
        // silent
      }

      // Redirect user according to role
      const nextParam = new URLSearchParams(window.location.search).get('next');
      if (actualRole === 'admin') {
        window.location.assign(nextParam ? safeNext(nextParam) : '/profile');
      } else if (actualRole === 'teacher') {
        window.location.assign(nextParam ? safeNext(nextParam) : '/profile');
      } else {
        window.location.assign(safeNext(nextParam));
      }
    } catch (err) {
      setMessage(authMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function continueWithGoogle() {
    if (busy) return;
    setMessage('');
    setSuccessMessage('');

    const supabase = browserSupabase();
    if (!supabase) {
      setMessage('Supabase is not configured.');
      return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
    } catch (err) {
      setMessage(authMessage(err));
      setBusy(false);
    }
  }

  async function resetPassword() {
    setMessage('');
    setSuccessMessage('');
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setMessage('Enter your email address first so we can send the password reset link.');
      return;
    }
    const supabase = browserSupabase();
    if (!supabase) {
      setMessage('Supabase is not configured.');
      return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
        redirectTo: `${window.location.origin}/auth`,
      });
      if (error) throw error;
      setSuccessMessage('Password reset link sent! Check your inbox to set a new password.');
    } catch (err) {
      setMessage(authMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main
      className="auth-layout"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        background: '#ffffff',
      }}
    >
      {/* Brand Hero Panel */}
      <section
        style={{
          padding: '6vw',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%)',
          borderRight: '1px solid #e2e8f0',
        }}
      >
        <Link className="brand" href="/courses" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 28 }}>🌿</span>
          <span style={{ font: '800 24px Manrope', color: '#166534' }}>PlayNexa</span>
        </Link>
        <div style={{ marginTop: 40, maxWidth: 440 }}>
          <div className="eyebrow" style={{ color: '#16a34a', fontWeight: 800 }}>
            GAME-BASED EDUCATIONAL PLATFORM
          </div>
          <h1 style={{ font: '800 36px/1.2 Manrope', color: '#0f172a', margin: '12px 0' }}>
            Play, Learn &amp; Grow — Together.
          </h1>
          <p style={{ color: '#475569', fontSize: 15, lineHeight: 1.6 }}>
            PlayNexa turns NCERT Class 6 subjects into interactive game worlds where every lesson is an adventure and every correct answer makes your garden bloom!
          </p>

          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#334155' }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#dcfce7', display: 'grid', placeItems: 'center', color: '#16a34a' }}>
                <User size={16} />
              </div>
              <span><strong>Students:</strong> Learn with video stories, play games & bloom plants</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#334155' }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#ede9fe', display: 'grid', placeItems: 'center', color: '#7c3aed' }}>
                <School size={16} />
              </div>
              <span><strong>Teachers:</strong> Track assigned students, activity timeline & quiz scores</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#334155' }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#fee2e2', display: 'grid', placeItems: 'center', color: '#dc2626' }}>
                <Shield size={16} />
              </div>
              <span><strong>Admin:</strong> Manage roles, system logs & school website usage analytics</span>
            </div>
          </div>
        </div>
      </section>

      {/* Auth Form Panel */}
      <section style={{ padding: '6vw 4vw', display: 'grid', placeItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          {/* THREE-ROLE SELECTOR TABS */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: 8 }}>
              Select Your Role
            </label>
            <div
              role="tablist"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                background: '#f1f5f9',
                padding: 4,
                borderRadius: 14,
                gap: 4,
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedRole === 'student'}
                onClick={() => handleRoleSelect('student')}
                style={{
                  minHeight: 44,
                  padding: '8px 12px',
                  borderRadius: 10,
                  border: 'none',
                  background: selectedRole === 'student' ? '#ffffff' : 'transparent',
                  color: selectedRole === 'student' ? '#166534' : '#64748b',
                  fontWeight: selectedRole === 'student' ? 800 : 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  boxShadow: selectedRole === 'student' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
                }}
              >
                <User size={15} />
                <span>Student</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={selectedRole === 'teacher'}
                onClick={() => handleRoleSelect('teacher')}
                style={{
                  minHeight: 44,
                  padding: '8px 12px',
                  borderRadius: 10,
                  border: 'none',
                  background: selectedRole === 'teacher' ? '#ffffff' : 'transparent',
                  color: selectedRole === 'teacher' ? '#6d28d9' : '#64748b',
                  fontWeight: selectedRole === 'teacher' ? 800 : 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  boxShadow: selectedRole === 'teacher' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
                }}
              >
                <School size={15} />
                <span>Teacher</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={selectedRole === 'admin'}
                onClick={() => handleRoleSelect('admin')}
                style={{
                  minHeight: 44,
                  padding: '8px 12px',
                  borderRadius: 10,
                  border: 'none',
                  background: selectedRole === 'admin' ? '#ffffff' : 'transparent',
                  color: selectedRole === 'admin' ? '#b91c1c' : '#64748b',
                  fontWeight: selectedRole === 'admin' ? 800 : 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  boxShadow: selectedRole === 'admin' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
                }}
              >
                <Shield size={15} />
                <span>Admin</span>
              </button>
            </div>
          </div>

          {/* Form Header */}
          <div style={{ marginBottom: 18 }}>
            <h2 style={{ font: '800 24px Manrope', margin: '0 0 6px 0', color: '#0f172a' }}>
              {selectedRole === 'admin'
                ? 'Admin Sign In'
                : signup
                ? `Create ${selectedRole === 'teacher' ? 'Teacher' : 'Student'} Account`
                : `${selectedRole === 'teacher' ? 'Teacher' : 'Student'} Sign In`}
            </h2>
            <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>
              {selectedRole === 'admin'
                ? 'Designated school administrator account'
                : signup
                ? 'Enter your name, email, and password to register.'
                : 'Enter your credentials to continue.'}
            </p>
          </div>

          {/* Messages */}
          {message && (
            <div
              role="alert"
              style={{
                background: '#fee2e2',
                color: '#991b1b',
                border: '1px solid #f87171',
                borderRadius: 12,
                padding: '10px 14px',
                fontSize: 13,
                marginBottom: 16,
                lineHeight: 1.4,
              }}
            >
              {message}
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              style={{
                background: '#dcfce7',
                color: '#166534',
                border: '1px solid #86efac',
                borderRadius: 12,
                padding: '10px 14px',
                fontSize: 13,
                marginBottom: 16,
                lineHeight: 1.4,
              }}
            >
              {successMessage}
            </div>
          )}

          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {signup && selectedRole !== 'admin' && (
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={inputStyle}
                />
              </div>
            )}

            <div>
              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                required
                placeholder={selectedRole === 'admin' ? 'admin@school.org' : 'you@example.com'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Password</label>
              <input
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={inputStyle}
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              style={{
                minHeight: 46,
                padding: '12px 20px',
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 800,
                background: selectedRole === 'admin' ? '#b91c1c' : selectedRole === 'teacher' ? '#7c3aed' : '#16a34a',
                color: '#ffffff',
                border: 'none',
                cursor: busy ? 'not-allowed' : 'pointer',
                opacity: busy ? 0.7 : 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                marginTop: 6,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
            >
              <span>{busy ? 'Verifying...' : signup ? 'Create Account' : `Sign In as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`}</span>
              <ArrowRight size={16} />
            </button>

            {/* Google OAuth Option */}
            <button
              type="button"
              onClick={continueWithGoogle}
              disabled={busy}
              style={{
                minHeight: 44,
                padding: '10px 16px',
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                background: '#ffffff',
                border: '1.5px solid #cbd5e1',
                color: '#334155',
                cursor: busy ? 'not-allowed' : 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <span>Continue with Google</span>
            </button>

            {/* Password Reset */}
            <button
              type="button"
              onClick={resetPassword}
              disabled={busy}
              style={{
                background: 'none',
                border: 'none',
                fontSize: 12,
                color: '#64748b',
                cursor: 'pointer',
                textDecoration: 'underline',
                marginTop: 4,
              }}
            >
              Forgot password? / First time setup
            </button>

            {/* Toggle Sign-In / Sign-Up for Non-Admins */}
            {selectedRole !== 'admin' && (
              <div style={{ textAlign: 'center', marginTop: 10, fontSize: 13, color: '#64748b' }}>
                {signup ? 'Already have an account?' : 'New to PlayNexa?'}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setSignup(!signup);
                    setMessage('');
                    setSuccessMessage('');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: selectedRole === 'teacher' ? '#7c3aed' : '#16a34a',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {signup ? 'Sign In' : 'Create an Account'}
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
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
