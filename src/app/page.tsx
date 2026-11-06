'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Sprout,
  ArrowRight,
  BookOpen,
  Gamepad2,
  Library,
} from 'lucide-react';
import { Shell } from '@/components/shell';
import { courses, getModuleById, type Course } from '@/lib/curriculum';
import { useStore, computeOverallStats } from '@/lib/store';
import { getPlantStage } from '@/lib/ml/child-report';

export default function Home() {
  const store = useStore();
  const stats = useStore(computeOverallStats);
  const lang = store.profile?.language || 'en';
  const studentName = store.profile?.name || 'Friend';

  // Game time is now tracked in My Growth — not shown as a separate widget here

  // Time-aware warm greeting
  const greetingText = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return `Good morning, ${studentName}! 🌻`;
    if (hour < 17) return `Good afternoon, ${studentName}! ☀️`;
    return `Good evening, ${studentName}! 🌸`;
  }, [studentName]);

  // Find active or recommended subject and module
  const { activeCourse, activeModule } = useMemo(() => {
    const studentGrade = store.profile.grade || 6;
    const gradeCourses = courses.filter((c) => c.grade === studentGrade);

    const lastActive = store.lastActiveModuleId ? getModuleById(store.lastActiveModuleId) : undefined;
    if (lastActive) {
      return { activeCourse: lastActive.course, activeModule: lastActive.module };
    }

    // Default to first module of first grade course
    const c = gradeCourses[0] || courses[0];
    return { activeCourse: c, activeModule: c.modules[0] };
  }, [store.lastActiveModuleId, store.profile.grade]);

  // Active module state in store
  const modState = store.modules[activeModule.id];
  const isBloomed = (modState?.bestScore || 0) >= 70;

  // Garden preview plants for the active course
  const gardenPlants = activeCourse.modules.map((m) => {
    const state = store.modules[m.id];
    const score = state?.bestScore || 0;
    const stage = getPlantStage(score);
    return {
      module: m,
      stage,
      emoji: stage === 'strong' ? '🌸' : stage === 'growing' ? '🌿' : '🌱',
    };
  });

  return (
    <Shell>
      {/* 1. TOP HEADER & GREETING */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <div className="eyebrow" style={{ color: '#16a34a' }}>
            PLAYNEXA LEARNING GARDEN
          </div>
          <h1 className="page-title" style={{ margin: '4px 0 6px 0', fontSize: 28 }}>
            {greetingText}
          </h1>
          <div className="subtle" style={{ fontSize: 14 }}>
            Your learning garden is waiting for you! Water plants with lessons and grow flowers with games.
          </div>
        </div>


      </div>

      {/* 2. "CONTINUE WHERE I STOPPED" BIG HERO BANNER */}
      <div
        className="card"
        style={{
          padding: '28px 26px',
          background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 50%, #fefce8 100%)',
          borderRadius: 24,
          border: '2px solid #86efac',
          marginBottom: 26,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, minWidth: 260 }}>
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 22,
              background: '#dcfce7',
              display: 'grid',
              placeItems: 'center',
              fontSize: 38,
              boxShadow: '0 6px 16px rgba(22, 163, 74, 0.15)',
            }}
          >
            {isBloomed ? '🌸' : activeModule.emoji || '🌱'}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span
                style={{
                  background: activeCourse.color,
                  color: '#ffffff',
                  fontSize: 11,
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: 20,
                  textTransform: 'uppercase',
                }}
              >
                {activeCourse.title[lang]}
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#16a34a' }}>
              Current Adventure
              </span>
            </div>
            <h2 style={{ font: '800 22px Manrope', color: '#142a1f', margin: 0 }}>
              {activeModule.title[lang]}
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#475569', maxWidth: 480 }}>
              {activeModule.description[lang]}
            </p>
          </div>
        </div>

        <div>
          <Link
            href={`/learn/${activeModule.id}`}
            className="button"
            style={{
              minHeight: 50,
              padding: '12px 28px',
              borderRadius: 16,
              background: '#16a34a',
              borderColor: '#16a34a',
              fontSize: 15,
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 6px 20px rgba(22, 163, 74, 0.25)',
              textDecoration: 'none',
            }}
          >
            <span>Continue Where I Stopped 🚀</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* 3. TODAY'S ADVENTURE: Recommended Lesson + Recommended Game */}
      <div style={{ marginBottom: 26 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <Sparkles size={18} color="#d97706" />
          <h2 style={{ font: '800 18px Manrope', color: '#0f172a', margin: 0 }}>
            Today's Adventure
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 18 }}>
          {/* Card A: Recommended Lesson */}
          <div
            className="card"
            style={{
              padding: 22,
              borderRadius: 20,
              background: '#ffffff',
              border: '1.5px solid #cbd5e1',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span
                  style={{
                    background: '#e0f2fe',
                    color: '#0369a1',
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: 20,
                  }}
                >
                  1. Lesson Read & Watch 📖
                </span>
                <span style={{ fontSize: 24 }}>🎬</span>
              </div>
              <h3 style={{ font: '800 17px Manrope', color: '#0f172a', margin: '0 0 6px 0' }}>
                {activeModule.title[lang]}
              </h3>
              <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.5 }}>
                {`Learn key concepts: ${activeModule.concepts.slice(0, 3).join(', ')}`}
              </p>
            </div>

            <div>
              <Link
                href={`/learn/${activeModule.id}`}
                className="button"
                style={{
                  minHeight: 44,
                  width: '100%',
                  justifyContent: 'center',
                  borderRadius: 12,
                  background: '#0284c7',
                  borderColor: '#0284c7',
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <BookOpen size={15} />
                <span>Open Lesson & Notes</span>
              </Link>
            </div>
          </div>

          {/* Card B: Recommended Game */}
          <div
            className="card"
            style={{
              padding: 22,
              borderRadius: 20,
              background: '#ffffff',
              border: '1.5px solid #cbd5e1',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span
                  style={{
                    background: '#fef3c7',
                    color: '#b45309',
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: 20,
                  }}
                >
                  2. Play Adventure Game 🎮
                </span>
                <span style={{ fontSize: 24 }}>☀️</span>
              </div>
              <h3 style={{ font: '800 17px Manrope', color: '#0f172a', margin: '0 0 6px 0' }}>
                {activeModule.gameType ? activeModule.gameType.replace('-', ' ').toUpperCase() : 'PLAY & GROW'}
              </h3>
              <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.5 }}>
                Play a fun game to master this topic. Wrong answers give gentle clues to help you understand!
              </p>
            </div>

            <div>
              <Link
                href={`/learn/${activeModule.id}`}
                className="button"
                style={{
                  minHeight: 44,
                  width: '100%',
                  justifyContent: 'center',
                  borderRadius: 12,
                  background: '#d97706',
                  borderColor: '#d97706',
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Gamepad2 size={15} />
                <span>Play Sunlight Game ☀️</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4. GARDEN PREVIEW ROW */}
      <div className="card" style={{ padding: 24, borderRadius: 22, marginBottom: 26 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h2 style={{ font: '800 18px Manrope', color: '#142a1f', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🏡</span>
              {`${activeCourse.title.en} Garden Preview`}
            </h2>
            <div style={{ fontSize: 13, color: '#16a34a', fontWeight: 700, marginTop: 2 }}>
              {stats.passedModulesCount} of 10 plants bloomed in your garden 🌸
            </div>
          </div>

          <Link
            href="/mastery"
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: '#15803d',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
             View Full Garden
          </Link>
        </div>

        {/* 10 Plants Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: 10 }}>
          {gardenPlants.map((plant, idx) => (
            <Link
              key={plant.module.id}
              href={`/learn/${plant.module.id}`}
              style={{
                textDecoration: 'none',
                padding: '12px 6px',
                borderRadius: 14,
                background: plant.stage === 'strong' ? '#f0fdf4' : plant.stage === 'growing' ? '#fffbeb' : '#f8fafc',
                border: `1.5px solid ${plant.stage === 'strong' ? '#86efac' : plant.stage === 'growing' ? '#fde68a' : '#e2e8f0'}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: 26 }}>{plant.emoji}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#334155', lineHeight: 1.2 }}>
                M{plant.module.order}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* 5. HELPER & LIBRARY FAST ACCESS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        <Link
          href="/tutor"
          className="card"
          style={{
            padding: 18,
            borderRadius: 18,
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            background: '#ffffff',
            border: '1.5px solid #cbd5e1',
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: '#dcfce7',
              display: 'grid',
              placeItems: 'center',
              fontSize: 24,
            }}
          >
            🦉
          </div>
          <div>
            <h4 style={{ font: '800 15px Manrope', color: '#0f172a', margin: '0 0 2px 0' }}>
              Helper Study Buddy
            </h4>
            <span style={{ fontSize: 12, color: '#64748b' }}>
              Ask questions and get friendly clues
            </span>
          </div>
        </Link>

        <Link
          href="/library"
          className="card"
          style={{
            padding: 18,
            borderRadius: 18,
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            background: '#ffffff',
            border: '1.5px solid #cbd5e1',
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: '#ede9fe',
              display: 'grid',
              placeItems: 'center',
              fontSize: 24,
            }}
          >
            📚
          </div>
          <div>
            <h4 style={{ font: '800 15px Manrope', color: '#0f172a', margin: '0 0 2px 0' }}>
              School Digital Library
            </h4>
            <span style={{ fontSize: 12, color: '#64748b' }}>
              NCERT, DIKSHA & Khan Academy books
            </span>
          </div>
        </Link>
      </div>
    </Shell>
  );
}
