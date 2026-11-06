'use client';

import { use, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  LockKeyhole,
  Play,
  Sprout,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { Shell } from '@/components/shell';
import { getCourseById } from '@/lib/curriculum';
import {
  useStore,
  computeCourseProgress,
  recordLectureWatched,
} from '@/lib/store';

export default function CourseDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const store = useStore();

  const course = getCourseById(id);
  if (!course) {
    notFound();
  }

  const courseProgress = computeCourseProgress(store, course.id);
  const buddy = course.buddy;

  // Find the first unlocked module (preferring the first unpassed unlocked one)
  const firstUnlockedMod = useMemo(() => {
    const unpassed = course.modules.find(
      (m) => store.modules[m.id]?.unlocked && store.modules[m.id]?.status !== 'passed'
    );
    if (unpassed) return unpassed;
    const firstUnlocked = course.modules.find((m) => store.modules[m.id]?.unlocked);
    return firstUnlocked || course.modules[0];
  }, [course.modules, store.modules]);

  const handleStartLearning = () => {
    recordLectureWatched(firstUnlockedMod.id);
    router.push(`/learn/${firstUnlockedMod.id}`);
  };

  return (
    <Shell>
      {/* Top Navigation Bar with Back button */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
          padding: '10px 16px',
          background: '#fff',
          borderRadius: 14,
          border: '1px solid #edf0eb',
        }}
      >
        <Link href="/courses" className="subtle" style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center' }}>
          <ArrowLeft size={16} style={{ marginRight: 6 }} />
          All Subjects
        </Link>
      </div>

      {/* Course Header Banner with Buddy */}
      <div
        style={{
          background: `linear-gradient(135deg, ${course.bgColor} 0%, #ffffff 100%)`,
          border: `2px solid ${course.borderColor}`,
          borderRadius: 20,
          padding: '24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <span
              style={{
                background: course.color,
                color: '#fff',
                width: 58,
                height: 58,
                borderRadius: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              }}
            >
              {course.icon}
            </span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: course.color, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  Garden Subject
                </span>
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 800, margin: '2px 0 6px 0', color: '#1a2e22' }}>
                {course.title.en}
              </h1>
              <p style={{ margin: 0, fontSize: 14, color: '#4b5563', maxWidth: 600 }}>
                {course.description.en}
              </p>
            </div>
          </div>

          {/* Quick Start / Continue Button */}
          <button
            onClick={handleStartLearning}
            className="btn btn-primary"
            style={{
              padding: '12px 24px',
              borderRadius: 14,
              fontSize: 14,
              fontWeight: 700,
              background: course.color,
              borderColor: course.color,
              boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Play size={16} fill="#fff" />
            {courseProgress.passed > 0
              ? 'Continue Growing'
              : 'Start Growing Garden'}
          </button>
        </div>

        {/* Buddy Speech Bubble */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: '#ffffff',
            border: `1px solid ${course.borderColor}`,
            padding: '10px 16px',
            borderRadius: 14,
          }}
        >
          <span style={{ fontSize: 28 }}>{buddy.avatarSvg}</span>
          <div>
            <span style={{ fontSize: 12, fontWeight: 700, color: course.color }}>
              {buddy.name.en}:
            </span>
            <p style={{ margin: 0, fontSize: 13, color: '#374151' }}>
              &ldquo;{buddy.greeting.en}&rdquo;
            </p>
          </div>
        </div>

        {/* Progress Summary Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 6 }}>
            <span>
              Garden Bloom Progress:{' '}
              {courseProgress.passed}/10 plants bloomed 🌸
            </span>
            <span>{courseProgress.percentage}%</span>
          </div>
          <div className="progress-track" style={{ height: 10, borderRadius: 6, background: '#e5e7eb' }}>
            <div
              className="progress-fill"
              style={{ width: `${courseProgress.percentage}%`, background: course.color, borderRadius: 6 }}
            />
          </div>
        </div>
      </div>

      {/* 10 Modules List: The 10 Plants */}
      <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1a2e22', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sprout size={20} color="#16a34a" />
        The 10 Plants in this Garden (Topics)
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {course.modules.map((mod, index) => {
          const modState = store.modules[mod.id];
          const isUnlocked = modState ? modState.unlocked : index === 0;
          const isPassed = modState?.status === 'passed';
          const isGrowing = isUnlocked && !isPassed;

          return (
            <div
              key={mod.id}
              className="card"
              style={{
                borderRadius: 16,
                padding: '18px 22px',
                border: isPassed ? '2px solid #86efac' : isUnlocked ? `2px solid ${course.borderColor}` : '1px solid #e5e7eb',
                background: isPassed ? '#f0fdf4' : isUnlocked ? '#ffffff' : '#f9fafb',
                opacity: isUnlocked ? 1 : 0.75,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 16,
              }}
            >
              {/* Plant Info */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minWidth: 260 }}>
                <span
                  style={{
                    fontSize: 26,
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isPassed ? '#dcfce7' : isUnlocked ? course.bgColor : '#f3f4f6',
                  }}
                >
                  {isPassed ? '🌸' : mod.emoji || '🌱'}
                </span>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: course.color, background: course.bgColor, padding: '2px 8px', borderRadius: 8 }}>
                      Plant {mod.order}
                    </span>
                    {isPassed && (
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#16a34a', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={13} /> Bloomed!
                      </span>
                    )}
                    {isGrowing && (
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#d97706' }}>
                        🌱 Growing now...
                      </span>
                    )}
                    {!isUnlocked && (
                      <span style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <LockKeyhole size={12} /> Sleeping Seed
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 4px 0', color: isUnlocked ? '#111827' : '#6b7280' }}>
                    {mod.title.en}
                  </h3>

                  <p style={{ margin: 0, fontSize: 13, color: '#4b5563', maxWidth: 540 }}>
                    {mod.description.en}
                  </p>

                  {/* Concept Pills */}
                  {mod.concepts && mod.concepts.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                      {mod.concepts.slice(0, 3).map((c, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: 11,
                            padding: '2px 8px',
                            borderRadius: 6,
                            background: '#f3f4f6',
                            color: '#4b5563',
                          }}
                        >
                          • {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {isUnlocked ? (
                  <>
                    <Link
                      href={`/learn/${mod.id}`}
                      className="btn"
                      style={{
                        padding: '9px 16px',
                        borderRadius: 12,
                        fontSize: 13,
                        fontWeight: 600,
                        background: '#ffffff',
                        border: `1.5px solid ${course.borderColor}`,
                        color: '#1a2e22',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        cursor: 'pointer',
                      }}
                    >
                      <BookOpen size={14} color={course.color} />
                      Learn & Play
                    </Link>

                    <Link
                      href={`/quiz/${mod.id}`}
                      className="btn btn-primary"
                      style={{
                        padding: '9px 18px',
                        borderRadius: 12,
                        fontSize: 13,
                        fontWeight: 700,
                        background: isPassed ? '#16a34a' : course.color,
                        borderColor: isPassed ? '#16a34a' : course.color,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        cursor: 'pointer',
                      }}
                    >
                      <Sparkles size={14} fill="#fff" />
                      {isPassed
                        ? 'Bloom Again'
                        : 'Bloom Quiz'}
                    </Link>
                  </>
                ) : (
                  <span style={{ fontSize: 12, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <LockKeyhole size={14} />
                    Pass previous plant to unlock
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
}
