'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Award,
  Wrench,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { Shell } from '@/components/shell';
import { getModuleById, courses } from '@/lib/curriculum';
import { useStore, type QuizAttempt } from '@/lib/store';
import { PASS_MARK } from '@/lib/config';

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const store = useStore();

  const entry = getModuleById(id);
  if (!entry) notFound();

  const { course, module: modDef } = entry;
  const modState = store.modules[id];

  // Latest attempt
  const attempts: QuizAttempt[] = modState?.attempts || [];
  const attempt = attempts[attempts.length - 1];

  // Find next module
  const currentIdx = course.modules.findIndex((m) => m.id === id);
  const nextModDef = course.modules[currentIdx + 1];
  const isLastModule = currentIdx === course.modules.length - 1;

  // Trigger sound effect on mount
  useEffect(() => {
    if (attempt && typeof window !== 'undefined') {
      try {
        const audio = new Audio(attempt.passed ? '/sounds/bloom.mp3' : '/sounds/sprout.mp3');
        audio.volume = 0.4;
        audio.play().catch(() => {});
      } catch {}
    }
  }, [id, store.modules]);

  if (!attempt) {
    return (
      <Shell>
        <div className="card" style={{ padding: 48, textAlign: 'center' }}>
          <h2 style={{ font: '700 20px Manrope', color: '#111827' }}>
            Loading Your Garden Result...
          </h2>
          <p className="subtle" style={{ marginTop: 8 }}>
            Gathering sunlight and bloom scores.
          </p>
          <Link href={`/learn/${id}`} className="button" style={{ marginTop: 16 }}>
            Back to Lesson
          </Link>
        </div>
      </Shell>
    );
  }

  const scorePct = attempt.score;
  const passed = scorePct >= PASS_MARK;

  return (
    <Shell>
      {/* Breadcrumb */}
      <div style={{ marginBottom: 16 }}>
        <Link href={`/learn/${id}`} className="subtle" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          <ArrowLeft size={14} /> Back to {modDef?.title.en || 'Lesson'}
        </Link>
      </div>

      <div className="eyebrow" style={{ color: passed ? '#15803d' : '#d97706' }}>
        GARDEN REPORT · BLOOM GOAL {PASS_MARK}%
      </div>
      <h1 className="page-title" style={{ margin: '4px 0 16px' }}>
        {modDef?.title.en || 'Quiz'}
      </h1>

      {/* Main Friendly Banner */}
      <div
        className="card"
        style={{
          padding: 32,
          background: passed
            ? 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)'
            : 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
          border: `2px solid ${passed ? '#86efac' : '#fde68a'}`,
          borderRadius: 20,
          marginBottom: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 24,
              background: passed ? '#dcfce7' : '#fef08a',
              display: 'grid',
              placeItems: 'center',
              fontSize: 44,
              boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
            }}
          >
            {passed ? '🌸' : '🌱'}
          </div>

          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  background: passed ? '#16a34a' : '#d97706',
                  color: '#ffffff',
                }}
              >
                {passed ? 'Plant Bloomed! 🌸' : 'Almost There, Growing! 🌱'}
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: passed ? '#15803d' : '#92400e' }}>
                {passed ? 'Superpower Energy!' : 'Water It Again!'}
              </span>
            </div>

            <div style={{ font: '800 34px Manrope', color: '#0f172a', marginTop: 8 }}>
              {scorePct}%{' '}
              <span style={{ fontSize: 16, fontWeight: 600, color: '#64748b' }}>
                ({attempt.totalPoints || 0} / {attempt.maxPoints || 10} marks)
              </span>
            </div>

            <p style={{ margin: '8px 0 0', fontSize: 14, color: '#334155', lineHeight: 1.5, maxWidth: 520 }}>
              {passed
                ? 'Wonderful job! Your plant soaked in bright sunshine and bloomed! The next adventure is unlocked.'
                : "Almost there! Your plant is growing well. Let's water it once more with a game in Fix-it Corner!"}
            </p>
          </div>
        </div>
      </div>

      {/* Friendly Actions */}
      <div
        className="card"
        style={{
          padding: 24,
          borderRadius: 18,
          marginBottom: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div style={{ font: '700 16px Manrope', color: '#0f172a' }}>
            Your Next Fun Step
          </div>
          <p className="subtle" style={{ margin: '4px 0 0', fontSize: 13 }}>
            {passed
              ? isLastModule
                ? 'All 10 modules bloomed! Explore your full garden.'
                : `Continue to ${nextModDef?.title.en || 'Next Lesson'}.`
              : 'Visit Fix-it Corner for friendly clues and guidance.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {!passed ? (
            <>
              <Link
                href={`/recovery/${id}`}
                className="button"
                style={{
                  minHeight: 44,
                  background: '#0284c7',
                  borderColor: '#0284c7',
                  fontSize: 14,
                  padding: '10px 20px',
                  borderRadius: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Wrench size={16} /> Visit Fix-it Corner 🛠️
              </Link>
              <Link
                href={`/quiz/${id}`}
                className="button"
                style={{
                  minHeight: 44,
                  background: '#16a34a',
                  borderColor: '#16a34a',
                  fontSize: 14,
                  padding: '10px 20px',
                  borderRadius: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <RotateCcw size={16} /> Try Bloom Quiz Again 🌸
              </Link>
            </>
          ) : isLastModule ? (
            <Link
              href="/courses"
              className="button"
              style={{
                minHeight: 44,
                background: '#15803d',
                borderColor: '#15803d',
                fontSize: 14,
                padding: '10px 20px',
                borderRadius: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Award size={16} /> All Subjects Bloomed! 🌟
            </Link>
          ) : (
            <Link
              href={`/learn/${nextModDef?.id || id}`}
              className="button"
              style={{
                minHeight: 44,
                fontSize: 14,
                padding: '10px 22px',
                borderRadius: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              Next Adventure <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>

      {/* Questions Summary Review */}
      <div className="card" style={{ padding: 24, borderRadius: 18 }}>
        <h3 style={{ font: '700 16px Manrope', color: '#0f172a', margin: '0 0 16px 0' }}>
          Quiz Concept Review
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
          {(attempt.mcqResults || []).map((q, idx) => (
            <div
              key={idx}
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                background: q.correct ? '#f0fdf4' : '#fffbeb',
                border: `1.5px solid ${q.correct ? '#bbf7d0' : '#fde68a'}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#64748b' }}>
                  Question {idx + 1}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 6,
                    background: q.correct ? '#dcfce7' : '#fef3c7',
                    color: q.correct ? '#166534' : '#92400e',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  {q.correct ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  {q.correct ? 'Correct' : 'Needs Water'}
                </span>
              </div>
              <strong style={{ fontSize: 13, color: '#0f172a' }}>{q.concept}</strong>
              {q.whyWrongText && !q.correct && (
                <p style={{ margin: '2px 0 0', fontSize: 12, color: '#b45309', lineHeight: 1.4 }}>
                  💡 {q.whyWrongText}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}
