'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { browserSupabase } from '@/lib/supabase-browser';
import { isDevBypass, getDevUser } from '@/lib/dev-auth';
import { setProfile, type Grade, type Lang } from '@/lib/store';

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const grade: Grade = 6;
  const language: Lang = 'en';
  const [parentEmail, setParentEmail] = useState('');
  const [classCode, setClassCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function finish() {
    setBusy(true);
    setError('');

    const studentName = name.trim() || 'Young Explorer';

    // Save to local store
    setProfile({
      name: studentName,
      grade,
      language,
      parentEmail: parentEmail.trim(),
      classCode: classCode.trim(),
    });

    if (isDevBypass()) {
      try {
        const dev = getDevUser();
        localStorage.setItem(
          'dev_onboarding',
          JSON.stringify({
            userId: dev.id,
            name: studentName,
            grade,
            language,
            parentEmail,
            classCode,
            updated_at: new Date().toISOString(),
          })
        );
      } catch {}

      router.push('/');
      setBusy(false);
      return;
    }

    const sb = browserSupabase();
    if (sb) {
      try {
        const { data: { user } } = await sb.auth.getUser();
        if (user) {
          await sb.from('profiles').upsert({
            id: user.id,
            full_name: studentName,
            grade,
            language,
            parent_email: parentEmail.trim(),
            class_code: classCode.trim(),
            updated_at: new Date().toISOString(),
          });
        }
      } catch {}
    }

    router.push('/');
    setBusy(false);
  }

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 20, background: '#f6f7f3' }}>
      <section className="card" style={{ width: '100%', maxWidth: 560, padding: 36, borderRadius: 20, boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <span style={{ fontSize: 28 }}>🌱</span>
          <span style={{ font: '800 22px Manrope', color: '#16382b' }}>PlayNexa</span>
        </div>

        <div className="eyebrow" style={{ color: '#237b5c', fontWeight: 800 }}>
          WELCOME TO YOUR GARDEN · STEP {step + 1} OF 2
        </div>

        {/* STEP 0: Name */}
        {step === 0 && (
          <div style={{ marginTop: 14 }}>
            <h1 className="page-title" style={{ fontSize: 26, margin: '8px 0' }}>What is your first name?</h1>
            <p className="subtle" style={{ fontSize: 14, marginBottom: 20 }}>
              We will call you by this name in your learning garden!
            </p>
            <input
              type="text"
              placeholder="e.g. Ravi, Ananya, Arjun"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 18px',
                fontSize: 16,
                borderRadius: 12,
                border: '2px solid #cbd5e1',
                outline: 'none',
              }}
              autoFocus
            />
          </div>
        )}

        {/* STEP 1: Parent Email or Class Code (Optional) */}
        {step === 1 && (
          <div style={{ marginTop: 14 }}>
            <h1 className="page-title" style={{ fontSize: 26, margin: '8px 0' }}>Parent email or Class code</h1>
            <p className="subtle" style={{ fontSize: 14, marginBottom: 20 }}>
              Optional: your parent or teacher can connect with your learning updates.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#475569', display: 'block', marginBottom: 4 }}>
                  Parent Email (Optional)
                </label>
                <input
                  type="email"
                  placeholder="parent@example.com"
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    fontSize: 14,
                    borderRadius: 10,
                    border: '1px solid #cbd5e1',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#475569', display: 'block', marginBottom: 4 }}>
                  Class Code (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. CLASS6A"
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    fontSize: 14,
                    borderRadius: 10,
                    border: '1px solid #cbd5e1',
                    outline: 'none',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {error && (
          <div style={{ marginTop: 16, color: '#dc2626', fontSize: 13, background: '#fef2f2', padding: 10, borderRadius: 8 }}>
            {error}
          </div>
        )}

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32 }}>
          {step > 0 ? (
            <button
              type="button"
              className="button ghost"
              onClick={() => setStep(step - 1)}
              style={{ padding: '10px 18px', fontSize: 13 }}
            >
              <ArrowLeft size={14} /> Back
            </button>
          ) : (
            <div />
          )}

          {step < 1 ? (
            <button
              type="button"
              className="button"
              onClick={() => setStep(step + 1)}
              style={{ padding: '12px 24px', fontSize: 14 }}
            >
              Next <ArrowRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              className="button"
              onClick={finish}
              disabled={busy}
              style={{ padding: '12px 28px', fontSize: 14, background: '#237b5c' }}
            >
              {busy ? 'Opening garden...' : 'Enter My Garden!'} <Sparkles size={14} />
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
