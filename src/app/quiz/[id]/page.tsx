'use client';

import { useState, useEffect, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check, Send, Clock, Flag, AlertCircle } from 'lucide-react';
import { Shell } from '@/components/shell';
import { useStore, recordQuizAttempt, recordMLSnapshot, type QuizAttempt, type ScoreBreakdown, type MistakeFingerprint } from '@/lib/store';
import { courses } from '@/lib/curriculum';
import { PASS_MARK } from '@/lib/config';

interface McqQuestion {
  id: string;
  concept: string;
  difficulty: 'Easy' | 'Intermediate' | 'Difficult';
  question: string;
  options: string[];
  type?: 'mcq' | 'true-false' | 'fill-blank';
  hint?: string;
}

export default function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const store = useStore();

  const [mcqs, setMcqs] = useState<McqQuestion[]>([]);
  const [activeVariant, setActiveVariant] = useState<'A' | 'B'>('A');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showHint, setShowHint] = useState(false);

  // User responses
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Navigator & UX states
  const [activeIdx, setActiveIdx] = useState(0);
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Timer & analytics tracking
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const questionTimesRef = useRef<number[]>(new Array(10).fill(0));
  const activeQuestionStartRef = useRef<number>(Date.now());

  // Module info
  const course = courses.find((c) => c.modules.some((m) => m.id === id));
  const modDef = course?.modules.find((m) => m.id === id);
  const modState = store.modules[id];

  // Decide variant
  useEffect(() => {
    const used = modState?.usedVariants || [];
    let chosen: 'A' | 'B' = 'A';
    if (used.includes('A') && !used.includes('B')) {
      chosen = 'B';
    } else if (used.length > 0) {
      chosen = used[used.length - 1] === 'A' ? 'B' : 'A';
    }
    setActiveVariant(chosen);
  }, [id, modState?.usedVariants]);

  // Fetch quiz questions
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetch(`/api/quiz/${id}?variant=${activeVariant}`)
      .then(async (res) => {
        if (!res.ok) {
          const genRes = await fetch('/api/generate-quiz', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ moduleId: id, variant: activeVariant }),
          });
          if (!genRes.ok) throw new Error('Could not load quiz questions.');
          return genRes.json();
        }
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const fetchedMcq: McqQuestion[] = data.mcq || [];
        setMcqs(fetchedMcq);
        setLoading(false);
        activeQuestionStartRef.current = Date.now();
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Failed to initialize assessment.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, activeVariant]);

  // Global elapsed timer
  useEffect(() => {
    if (loading || submitting) return;
    const interval = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [loading, submitting]);

  // Question navigation and time recording
  const handleSelectQuestion = (newIdx: number) => {
    if (newIdx < 0 || newIdx >= mcqs.length) return;
    const now = Date.now();
    const duration = Math.round((now - activeQuestionStartRef.current) / 1000);
    questionTimesRef.current[activeIdx] = (questionTimesRef.current[activeIdx] || 0) + duration;
    activeQuestionStartRef.current = now;
    setActiveIdx(newIdx);
  };

  const totalQuestions = mcqs.length;
  const answeredMcqCount = Object.keys(answers).length;
  const totalAnswered = answeredMcqCount;

  // Final Submit
  const handleFinalSubmit = async () => {
    const now = Date.now();
    const duration = Math.round((now - activeQuestionStartRef.current) / 1000);
    questionTimesRef.current[activeIdx] = (questionTimesRef.current[activeIdx] || 0) + duration;

    setShowSubmitModal(false);
    setSubmitting(true);
    setError('');

    try {
      const response = await fetch(`/api/quiz/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers,
          timePerQuestion: questionTimesRef.current,
          variant: activeVariant,
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Submission failed');

      const wrongCount = mcqs.length - (result.breakdown?.mcqEasy?.correct + result.breakdown?.mcqIntermediate?.correct + result.breakdown?.mcqDifficult?.correct || 0);
      const avgTime = elapsedSeconds / Math.max(1, totalQuestions);
      const mistakeFingerprint: MistakeFingerprint = {
        conceptualGap: Math.min(100, Math.round(wrongCount * 12)),
        syntaxSlip: 0,
        logicEdgeCase: Math.min(100, Math.round((result.breakdown?.mcqDifficult?.given - result.breakdown?.mcqDifficult?.correct || 0) * 18)),
        timePressure: avgTime < 15 ? 75 : avgTime < 30 ? 40 : 15,
        randomGuessing: questionTimesRef.current.some((t, i) => t < 5 && answers[mcqs[i]?.id] !== undefined) ? 65 : 10,
      };

      const attemptRecord: QuizAttempt = {
        id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        moduleId: id,
        variant: activeVariant,
        answers,
        mcqResults: Object.entries(result.mcqResults || {}).map(([qId, r]: [string, any]) => {
          const qObj = mcqs.find((m) => m.id === qId);
          return {
            questionId: qId,
            concept: r.concept,
            difficulty: r.difficulty,
            userAnswer: r.studentAnswer ?? -1,
            correctAnswer: r.correctAnswer,
            correct: r.correct,
            earned: r.correct ? 1 : 0,
            timeSeconds: questionTimesRef.current[mcqs.findIndex((m) => m.id === qId)] || 10,
            whyWrongText: r.whyWrongText || '',
            questionText: qObj?.question || '',
          };
        }),
        timePerQuestion: questionTimesRef.current,
        score: result.score,
        totalPoints: result.pointsEarned,
        maxPoints: result.totalPossible,
        passed: result.passed,
        date: new Date().toISOString(),
        breakdown: result.breakdown as ScoreBreakdown,
        conceptMastery: result.concepts || [],
        weakConcepts: result.weak || [],
        mistakeFingerprint,
      };

      recordQuizAttempt(attemptRecord);

      fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moduleId: id,
          latestAttempt: attemptRecord,
          historicalAttempts: modState?.attempts || [],
          lectureWatched: modState?.lectureWatched,
        }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((mlData) => {
          if (mlData) {
            recordMLSnapshot(id, {
              at: new Date().toISOString(),
              passProbability: mlData.passProbability,
              archetype: mlData.archetype,
              weakestConcepts: mlData.weakestConcepts || [],
              bktConcepts: mlData.bktConcepts || [],
              retentionForecast: mlData.retentionForecast,
              predictedScore: mlData.predictedScore,
              recommendedNextAction: mlData.recommendedNextAction,
              source: mlData.source,
            });
          }
        })
        .catch(() => {});

      router.push(`/result/${id}`);
    } catch (err: any) {
      setError(err.message || 'Error scoring assessment.');
      setSubmitting(false);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) {
    return (
      <Shell>
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <div className="subtle">Preparing questions for your adventure...</div>
        </div>
      </Shell>
    );
  }

  const currentMcq = mcqs[activeIdx];

  return (
    <Shell>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <Link href={`/learn/${id}`} className="subtle" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          <ArrowLeft size={14} /> Back to {modDef?.title.en || 'Module'}
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#f0fdf4', padding: '6px 12px', borderRadius: 20, border: '1px solid #bbf7d0', fontSize: 13, fontWeight: 700, color: '#166534' }}>
            <Clock size={15} />
            <span>{formatTime(elapsedSeconds)}</span>
          </div>
          <span className="tag" style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0' }}>
            Variant {activeVariant}
          </span>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div className="eyebrow">MODULE QUIZ · PASS MARK {PASS_MARK}%</div>
        <h1 className="page-title" style={{ margin: '4px 0 8px' }}>
          {modDef?.title.en || 'Concept Check'}
        </h1>
        <p className="subtle" style={{ margin: 0, fontSize: 14 }}>
          10 Questions: test your knowledge and help your garden bloom!
        </p>
      </div>

      {error && (
        <div className="recommendation" style={{ borderLeftColor: '#ef4444', background: '#fef2f2', color: '#991b1b', marginBottom: 20 }} role="alert">
          <AlertCircle size={16} style={{ display: 'inline', marginRight: 8, verticalAlign: 'text-bottom' }} />
          {error}
        </div>
      )}

      {/* Main Grid: Left Navigator & Right Question Area */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24, alignItems: 'start' }}>
        {/* Left: Question Navigator Box */}
        <div className="card" style={{ padding: 16, position: 'sticky', top: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ font: '700 13px Manrope', color: '#142a1f' }}>Question Navigator</span>
            <span style={{ fontSize: 12, color: '#4b735f', fontWeight: 600 }}>
              {totalAnswered} / {totalQuestions}
            </span>
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
              {mcqs.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isCurrent = activeIdx === idx;
                const isFlagged = !!flagged[idx];

                return (
                  <button
                    key={q.id}
                    onClick={() => handleSelectQuestion(idx)}
                    style={{
                      position: 'relative',
                      height: 34,
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: isCurrent ? '2px solid #142a1f' : '1px solid #d1fae5',
                      background: isAnswered ? '#10b981' : '#f9fafb',
                      color: isAnswered ? '#ffffff' : '#374151',
                      transition: 'all 0.15s ease',
                    }}
                    title={`Q${idx + 1}: ${q.difficulty} - ${q.concept}`}
                  >
                    {idx + 1}
                    {isFlagged && (
                      <span
                        style={{
                          position: 'absolute',
                          top: -3,
                          right: -3,
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: '#f59e0b',
                          border: '1px solid #ffffff',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div style={{ fontSize: 11, color: '#6b7280', display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid #f3f4f6', paddingTop: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: '#10b981' }} /> Answered
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: '#f9fafb', border: '1px solid #d1d5db' }} /> Unanswered
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} /> Flagged
            </div>
          </div>

          {/* Submit Test Button */}
          <button
            className="button"
            onClick={() => setShowSubmitModal(true)}
            style={{ width: '100%', marginTop: 16, justifyContent: 'center' }}
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Submit Quiz'} <Send size={14} />
          </button>
        </div>

        {/* Right: Active Question Panel */}
        <div style={{ minWidth: 0 }}>
          {currentMcq && (
            <div className="card" style={{ padding: 28 }}>
              {/* Question Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="tag" style={{ background: '#ecfdf5', color: '#047857' }}>{currentMcq.concept}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: currentMcq.difficulty === 'Easy' ? '#059669' : currentMcq.difficulty === 'Intermediate' ? '#d97706' : '#dc2626' }}>
                    {currentMcq.difficulty} (1 pt)
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {currentMcq.hint && (
                    <button
                      onClick={() => setShowHint(!showHint)}
                      style={{
                        background: showHint ? '#fff7ed' : '#ffffff',
                        color: '#c2410c',
                        border: '1px solid #fed7aa',
                        padding: '4px 10px',
                        borderRadius: 6,
                        fontSize: 12,
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        cursor: 'pointer',
                      }}
                    >
                      💡 {showHint ? 'Hide Clue' : 'Friendly Clue'}
                    </button>
                  )}
                  <button
                    onClick={() => setFlagged((prev) => ({ ...prev, [activeIdx]: !prev[activeIdx] }))}
                    style={{
                      background: flagged[activeIdx] ? '#fef3c7' : '#f9fafb',
                      color: flagged[activeIdx] ? '#b45309' : '#6b7280',
                      border: '1px solid',
                      borderColor: flagged[activeIdx] ? '#fde68a' : '#e5e7eb',
                      padding: '4px 10px',
                      borderRadius: 6,
                      fontSize: 12,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      cursor: 'pointer',
                    }}
                  >
                    <Flag size={12} fill={flagged[activeIdx] ? '#b45309' : 'none'} />
                    {flagged[activeIdx] ? 'Flagged' : 'Flag'}
                  </button>
                  <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 600 }}>
                    Question {activeIdx + 1} of {totalQuestions}
                  </span>
                </div>
              </div>

              {/* Gentle Clue Drawer */}
              {showHint && currentMcq.hint && (
                <div
                  style={{
                    background: '#fffbeb',
                    border: '1px solid #fef3c7',
                    borderRadius: 10,
                    padding: '10px 14px',
                    marginBottom: 16,
                    fontSize: 13,
                    color: '#92400e',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span>💡 <strong>Friendly Clue:</strong> {currentMcq.hint}</span>
                </div>
              )}

              {/* Question Text */}
              <h2 style={{ font: '700 17px/1.6 Manrope', color: '#111827', margin: '16px 0 24px' }}>
                {currentMcq.question}
              </h2>

              {/* Options: supports MCQ, True/False, and Fill-in-the-blank tiles */}
              {currentMcq.type === 'fill-blank' ? (
                <div>
                  <p style={{ fontSize: 12, color: '#6b7280', fontWeight: 600, marginBottom: 10 }}>
                    👉 Tap a word tile to place it into the blank:
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                    {currentMcq.options.map((opt, i) => {
                      const isSelected = answers[currentMcq.id] === i;
                      return (
                        <button
                          key={i}
                          onClick={() => setAnswers({ ...answers, [currentMcq.id]: i })}
                          style={{
                            minHeight: 52,
                            padding: '12px 18px',
                            borderRadius: 12,
                            border: isSelected ? '2.5px solid #16a34a' : '1.5px solid #cbd5e1',
                            background: isSelected ? '#dcfce7' : '#f8fafc',
                            color: isSelected ? '#15803d' : '#1e293b',
                            fontSize: 15,
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 8,
                            transition: 'all 0.15s ease',
                          }}
                        >
                          <span>🏷️</span>
                          <span>{opt}</span>
                          {isSelected && <Check size={18} color="#16a34a" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : currentMcq.type === 'true-false' ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
                  {currentMcq.options.map((opt, i) => {
                    const isSelected = answers[currentMcq.id] === i;
                    const isTrue = opt.toLowerCase() === 'true';
                    return (
                      <button
                        key={i}
                        onClick={() => setAnswers({ ...answers, [currentMcq.id]: i })}
                        style={{
                          minHeight: 56,
                          padding: '16px 20px',
                          borderRadius: 14,
                          border: isSelected ? '2.5px solid #16a34a' : '1.5px solid #e2e8f0',
                          background: isSelected ? '#dcfce7' : '#ffffff',
                          color: isSelected ? '#166534' : '#1e293b',
                          fontSize: 16,
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 10,
                          boxShadow: isSelected ? '0 4px 12px rgba(22, 163, 74, 0.15)' : 'none',
                        }}
                      >
                        <span style={{ fontSize: 20 }}>{isTrue ? '👍' : '👎'}</span>
                        <span>{opt}</span>
                        {isSelected && <Check size={18} color="#16a34a" />}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {currentMcq.options.map((opt, i) => {
                    const isSelected = answers[currentMcq.id] === i;
                    return (
                      <button
                        key={i}
                        onClick={() => setAnswers({ ...answers, [currentMcq.id]: i })}
                        className={`quiz-option ${isSelected ? 'selected' : ''}`}
                        style={{
                          textAlign: 'left',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          minHeight: 48,
                          padding: '12px 16px',
                          borderRadius: 10,
                          fontSize: 14,
                          lineHeight: 1.5,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span
                            style={{
                              display: 'inline-grid',
                              placeItems: 'center',
                              width: 28,
                              height: 28,
                              borderRadius: 8,
                              fontSize: 13,
                              fontWeight: 700,
                              background: isSelected ? '#10b981' : '#f3f4f6',
                              color: isSelected ? '#ffffff' : '#374151',
                            }}
                          >
                            {String.fromCharCode(65 + i)}
                          </span>
                          <span style={{ color: '#1f2937' }}>{opt}</span>
                        </div>
                        {isSelected && <Check size={18} style={{ color: '#059669', flexShrink: 0 }} />}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Navigation Controls */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32, paddingTop: 20, borderTop: '1px solid #f3f4f6' }}>
                <button
                  className="ghost-button"
                  disabled={activeIdx === 0}
                  onClick={() => handleSelectQuestion(activeIdx - 1)}
                  style={{ opacity: activeIdx === 0 ? 0.4 : 1 }}
                >
                  ← Previous
                </button>
                {activeIdx < totalQuestions - 1 ? (
                  <button
                    className="button"
                    onClick={() => handleSelectQuestion(activeIdx + 1)}
                  >
                    Next Question →
                  </button>
                ) : (
                  <button
                    className="button"
                    onClick={() => setShowSubmitModal(true)}
                  >
                    Finish & Submit <Send size={14} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.45)',
            display: 'grid',
            placeItems: 'center',
            zIndex: 1000,
            padding: 16,
          }}
        >
          <div className="card" style={{ maxWidth: 480, width: '100%', padding: 24, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ font: '700 18px Manrope', margin: '0 0 10px', color: '#111827' }}>
              Confirm Assessment Submission
            </h3>
            <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.5, margin: '0 0 16px' }}>
              You have answered <strong>{totalAnswered} of {totalQuestions}</strong> questions.
              {totalQuestions - totalAnswered > 0 && (
                <span style={{ display: 'block', color: '#dc2626', marginTop: 6, fontWeight: 600 }}>
                  ⚠️ You still have {totalQuestions - totalAnswered} unanswered question(s).
                </span>
              )}
            </p>

            <div style={{ background: '#f9fafb', padding: 12, borderRadius: 8, fontSize: 13, marginBottom: 20 }}>
              <div>• 10 Questions (1 mark each, 10 marks total)</div>
              <div>• Pass Mark: <strong>{PASS_MARK}%</strong> (7 / 10 marks needed)</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                className="ghost-button"
                onClick={() => setShowSubmitModal(false)}
                disabled={submitting}
              >
                Back to Test
              </button>
              <button
                className="button"
                onClick={handleFinalSubmit}
                disabled={submitting}
              >
                {submitting ? 'Scoring...' : 'Yes, Submit Test'}
              </button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
