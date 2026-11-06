'use client';

import { useState } from 'react';
import { Send, Sparkles, Volume2, VolumeX, Heart } from 'lucide-react';
import { Shell } from '@/components/shell';
import { useStore } from '@/lib/store';
import { courses } from '@/lib/curriculum';

export default function TutorPage() {
  const store = useStore();
  const studentName = store.profile?.name || 'Friend';

  // Determine current active module and course from store
  const activeModId = store.lastActiveModuleId || 'maths-6-m1';
  const activeCourse = courses.find((c) => c.modules.some((m) => m.id === activeModId)) || courses[0];
  const activeMod = activeCourse.modules.find((m) => m.id === activeModId) || activeCourse.modules[0];

  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;

    setBusy(true);
    setReply('');
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          subject: activeCourse.title.en,
          moduleId: activeMod.id,
        }),
      });

      const data = await res.json();
      setReply(
        data.reply ||
          data.error ||
          'I could not answer right now. Please try asking again!'
      );
    } catch {
      setReply('Could not connect right now. Please try again in a moment! 🌸');
    } finally {
      setBusy(false);
    }
  }

  const promptSuggestions = [
    `Can you explain ${activeMod.title.en} with a fun real-world example? 🏏`,
    `Give me a helpful clue to understand this lesson easily! 💡`,
    `How does this topic help us in everyday life? 🌍`,
  ];

  const handleSpeakReply = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !reply) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(reply);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Shell>
      <div className="eyebrow" style={{ color: '#16a34a' }}>
        YOUR AI STUDY BUDDY
      </div>
      <h1 className="page-title" style={{ margin: '4px 0 8px' }}>
        Helper (AI Study Buddy)
      </h1>
      <div className="subtle" style={{ margin: '0 0 24px', fontSize: 14 }}>
        A patient, friendly place to ask school questions and get warm, simple answers.
      </div>

      <div
        className="card"
        style={{
          maxWidth: 820,
          minHeight: 480,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 24,
          padding: 24,
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
          border: '2px solid #bbf7d0',
        }}
      >
        {/* Tutor Header with Dynamic Context */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 16,
            borderBottom: '1.5px solid #edf0eb',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: '#dcfce7',
                display: 'grid',
                placeItems: 'center',
                fontSize: 22,
              }}
            >
              🦉
            </div>
            <div>
              <b style={{ fontSize: 15, color: '#0f172a' }}>
                Helper Buddy
              </b>
              <div className="subtle" style={{ fontSize: 12 }}>
                {activeCourse.title.en} · {activeMod.title.en}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: '#f0fdf4',
              padding: '4px 12px',
              borderRadius: 20,
              border: '1px solid #bbf7d0',
              fontSize: 12,
              fontWeight: 700,
              color: '#166534',
            }}
          >
            <Heart size={14} fill="#22c55e" color="#22c55e" />
            <span>Class 5–7 Friendly</span>
          </div>
        </div>

        {/* Message Area */}
        <div style={{ padding: '24px 0', flex: 1 }}>
          {!reply ? (
            <div
              className="recommendation"
              style={{
                background: '#f8fafc',
                borderColor: '#e2e8f0',
                borderRadius: 16,
                padding: 20,
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 15, color: '#0f172a' }}>
                Hi {studentName}! What curious question do you have today?
              </div>
              <p className="subtle" style={{ fontSize: 13, margin: '6px 0 16px', lineHeight: 1.6 }}>
                I am ready to help you with {activeMod.title.en}. Ask me for friendly analogies, simple examples, or memory clues!
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {promptSuggestions.map((x) => (
                  <button
                    key={x}
                    className="filter"
                    onClick={() => setQuestion(x)}
                    style={{
                      fontSize: 12,
                      cursor: 'pointer',
                      borderRadius: 10,
                      padding: '8px 14px',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                    }}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div
              className="recommendation"
              style={{
                background: '#f0fdf4',
                borderColor: '#bbf7d0',
                borderRadius: 18,
                padding: 20,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#166534',
                  marginBottom: 10,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={14} color="#16a34a" />
                  <span>Helper Answer:</span>
                </div>

                <button
                  onClick={handleSpeakReply}
                  style={{
                    border: 'none',
                    background: '#dcfce7',
                    padding: '4px 10px',
                    borderRadius: 10,
                    color: '#166534',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  {isSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  <span>{isSpeaking ? 'Stop' : 'Listen 🔊'}</span>
                </button>
              </div>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.7,
                  whiteSpace: 'pre-wrap',
                  color: '#142a1f',
                  margin: 0,
                  fontWeight: 500,
                }}
              >
                {reply}
              </p>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form onSubmit={ask} style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
          <input
            aria-label="Ask your Helper"
            placeholder={`Ask a question about ${activeMod.title.en}...`}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={500}
            style={{
              flex: 1,
              border: '1.5px solid #cbd5e1',
              borderRadius: 12,
              padding: '12px 16px',
              font: 'inherit',
              fontSize: 14,
              outline: 'none',
            }}
          />
          <button
            className="button"
            disabled={busy || !question.trim()}
            style={{
              minHeight: 46,
              padding: '0 20px',
              borderRadius: 12,
              background: '#16a34a',
              borderColor: '#16a34a',
            }}
          >
            {busy ? 'Thinking...' : 'Ask'} <Send size={14} />
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#94a3b8', marginTop: 10 }}>
          <span>Safe & friendly AI helper for Classes 5–7.</span>
          <span>{question.length} / 500</span>
        </div>
      </div>
    </Shell>
  );
}
