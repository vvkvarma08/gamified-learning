'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Volume2,
  VolumeX,
  Sparkles,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { Shell } from '@/components/shell';
import { useStore, type ModuleState, type QuizAttempt } from '@/lib/store';
import { courses } from '@/lib/curriculum';
import { explainForChild, getPlantStage, getPlantStageLabel, type PlantStage } from '@/lib/ml/child-report';
import { useGameTime } from '@/lib/useGameTime';

export default function MyGrowthPage() {
  const store = useStore();
  const studentName = store.profile?.name || 'Friend';

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('maths-6');
  const [selectedPlantModuleId, setSelectedPlantModuleId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Game time tracking for the My Growth display
  const { secondsUsed, totalAllowedSeconds } = useGameTime({ enabled: false });

  // Available subjects for the child's grade
  const gradeSubjects = courses.filter((c) => c.grade === store.profile.grade || c.grade === 6);
  const activeCourse = gradeSubjects.find((c) => c.id === selectedSubjectId) || gradeSubjects[0];

  // Derive all attempts across the curriculum
  const allAttempts: QuizAttempt[] = Object.values(store.modules).flatMap((m) => m.attempts || []);
  const latestSnapshot = store.mlSnapshots?.[activeCourse?.modules[0]?.id || ''];

  // Calculate plant counts for selected subject
  let blooming = 0;
  let growing = 0;
  let seeds = 0;

  const subjectModules = activeCourse?.modules || [];
  const plantStates = subjectModules.map((m) => {
    const modState: ModuleState | undefined = store.modules[m.id];
    const bestScore = modState?.bestScore || 0;
    const stage: PlantStage = getPlantStage(bestScore);
    if (stage === 'strong') blooming++;
    else if (stage === 'growing') growing++;
    else seeds++;
    return {
      moduleDef: m,
      modState,
      bestScore,
      stage,
    };
  });

  // Build child report using explainForChild
  const childReport = explainForChild(
    latestSnapshot || {
      bktConcepts: subjectModules.flatMap((m) =>
        m.concepts.map((c, i) => ({
          name: c,
          rawMastery: (store.modules[m.id]?.bestScore || (i === 0 ? 80 : 30)),
        }))
      ),
    },
    'en',
    studentName
  );

  // Mistake Detective: gather last 5 mistakes with whyWrong stories
  const recentMistakes: Array<{
    moduleId: string;
    moduleTitle: string;
    concept: string;
    whyWrong: string;
  }> = [];

  for (const att of allAttempts.slice().reverse()) {
    if (recentMistakes.length >= 5) break;
    const modObj = courses.flatMap((c) => c.modules).find((m) => m.id === att.moduleId);

    for (const r of att.mcqResults || []) {
      if (!r.correct) {
        recentMistakes.push({
          moduleId: att.moduleId,
          moduleTitle: modObj?.title.en || 'Lesson',
          concept: r.concept,
          whyWrong: r.whyWrongText || `Review the rule for ${r.concept} carefully!`,
        });
        if (recentMistakes.length >= 5) break;
      }
    }
  }

  // Selected Plant Detail
  const selectedPlant = plantStates.find((p) => p.moduleDef.id === selectedPlantModuleId);

  // Text-To-Speech: Say It Aloud
  const handleSayItAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(childReport.spokenSummary);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Shell>
      {/* 1. TOP CELEBRATORY BANNER */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)',
          border: '2px solid #86efac',
          borderRadius: 20,
          padding: '24px 28px',
          marginBottom: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              background: '#22c55e',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              boxShadow: '0 4px 14px rgba(34, 197, 94, 0.25)',
            }}
          >
            🌸
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span
                style={{
                  background: '#16a34a',
                  color: '#ffffff',
                  fontSize: 12,
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: 20,
                }}
              >
                My Growth
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#15803d' }}>
                Garden Adventure
              </span>
            </div>
            <h1 style={{ font: '800 24px/1.3 Manrope', color: '#142a1f', margin: 0 }}>
              Hi {studentName}! Your garden has {blooming} blooming plants, {growing} growing and {seeds} seeds.
            </h1>
          </div>
        </div>

        {/* Say It Aloud Button */}
        <div>
          <button
            onClick={handleSayItAloud}
            style={{
              minHeight: 46,
              padding: '10px 20px',
              borderRadius: 14,
              border: '2px solid #86efac',
              background: isSpeaking ? '#dcfce7' : '#ffffff',
              color: '#15803d',
              fontSize: 14,
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 12px rgba(22, 163, 74, 0.1)',
            }}
            title="Read my report aloud"
          >
            {isSpeaking ? <VolumeX size={18} /> : <Volume2 size={18} />}
            <span>{isSpeaking ? 'Stop Speaking' : 'Read My Report 🔊'}</span>
          </button>
        </div>
      </div>

      {/* Subject Filter Switcher */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 20 }}>
        {gradeSubjects.map((s) => {
          const isSelected = s.id === selectedSubjectId;
          return (
            <button
              key={s.id}
              onClick={() => {
                setSelectedSubjectId(s.id);
                setSelectedPlantModuleId(null);
              }}
              style={{
                minHeight: 42,
                padding: '8px 16px',
                borderRadius: 12,
                border: isSelected ? '2px solid #16a34a' : '1px solid #cbd5e1',
                background: isSelected ? '#dcfce7' : '#ffffff',
                color: isSelected ? '#15803d' : '#475569',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                whiteSpace: 'nowrap',
              }}
            >
              <span>{s.icon}</span>
              <span>{s.title.en}</span>
            </button>
          );
        })}
      </div>

      {/* 2. MY GARDEN */}
      <div className="card" style={{ padding: 24, borderRadius: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h2 style={{ font: '800 18px Manrope', color: '#142a1f', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🏡</span>
              <span>{activeCourse.title.en} Garden</span>
            </h2>
            <p className="subtle" style={{ margin: '4px 0 0', fontSize: 13 }}>
              Tap any plant below to see what you know and what to practise:
            </p>
          </div>

          {/* Plant Legend */}
          <div style={{ display: 'flex', gap: 12, fontSize: 12, fontWeight: 700 }}>
            <span style={{ color: '#16a34a' }}>🌸 Bloomed</span>
            <span style={{ color: '#d97706' }}>🌿 Growing</span>
            <span style={{ color: '#64748b' }}>🌱 Seed</span>
          </div>
        </div>

        {/* Garden Grid: 10 Plants */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 12 }}>
          {plantStates.map((plant) => {
            const isSelected = plant.moduleDef.id === selectedPlantModuleId;
            const emoji = plant.stage === 'strong' ? '🌸' : plant.stage === 'growing' ? '🌿' : '🌱';
            const bgColor = plant.stage === 'strong' ? '#f0fdf4' : plant.stage === 'growing' ? '#fffbeb' : '#f8fafc';
            const borderColor = isSelected ? '#16a34a' : plant.stage === 'strong' ? '#bbf7d0' : plant.stage === 'growing' ? '#fde68a' : '#e2e8f0';

            return (
              <button
                key={plant.moduleDef.id}
                onClick={() => setSelectedPlantModuleId(plant.moduleDef.id)}
                style={{
                  minHeight: 110,
                  padding: '14px 10px',
                  borderRadius: 16,
                  border: `2px solid ${borderColor}`,
                  background: bgColor,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  gap: 6,
                  transition: 'all 0.15s ease',
                  boxShadow: isSelected ? '0 4px 12px rgba(22, 163, 74, 0.15)' : 'none',
                }}
              >
                <span style={{ fontSize: 32 }}>{emoji}</span>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#1e293b', lineHeight: 1.2 }}>
                  {plant.moduleDef.title.en}
                </span>
                <span style={{ fontSize: 11, fontWeight: 700, color: plant.stage === 'strong' ? '#16a34a' : plant.stage === 'growing' ? '#d97706' : '#94a3b8' }}>
                  {getPlantStageLabel(plant.stage, 'en')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Plant Detail Expansion */}
        {selectedPlant && (
          <div
            style={{
              marginTop: 18,
              padding: 16,
              borderRadius: 14,
              background: '#f8fafc',
              border: '1.5px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 20 }}>
                  {selectedPlant.stage === 'strong' ? '🌸' : selectedPlant.stage === 'growing' ? '🌿' : '🌱'}
                </span>
                <strong style={{ fontSize: 15, color: '#0f172a' }}>
                  {selectedPlant.moduleDef.title.en}
                </strong>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#16a34a' }}>
                  ({getPlantStageLabel(selectedPlant.stage, 'en')})
                </span>
              </div>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: '#475569' }}>
                Core concepts: {selectedPlant.moduleDef.concepts.join(', ')}
              </p>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Link
                href={`/learn/${selectedPlant.moduleDef.id}`}
                className="button"
                style={{
                  minHeight: 40,
                  fontSize: 13,
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: '#16a34a',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <BookOpen size={14} /> Visit Lesson 📖
              </Link>
              <Link
                href={`/quiz/${selectedPlant.moduleDef.id}`}
                className="button"
                style={{
                  minHeight: 40,
                  fontSize: 13,
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: '#fdf2f8',
                  color: '#be185d',
                  border: '1.5px solid #fbcfe8',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Sparkles size={14} /> Bloom Quiz 🌸
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* 3 & 4. SUPERPOWERS & NEXT ADVENTURES */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20, marginBottom: 24 }}>
        {/* 3. My Superpowers */}
        <div className="card" style={{ padding: 22, borderRadius: 20, background: '#f0fdf4', border: '1.5px solid #86efac' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 24 }}>🌟</span>
            <h3 style={{ font: '800 17px Manrope', color: '#166534', margin: 0 }}>
              My Superpowers
            </h3>
          </div>
          <p style={{ fontSize: 13, color: '#15803d', margin: '0 0 14px 0' }}>
            You showed brilliant understanding in these concepts!
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {childReport.superpowers.map((sp, idx) => (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  background: '#ffffff',
                  borderRadius: 12,
                  border: '1px solid #bbf7d0',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#166534',
                }}
              >
                {sp}
              </div>
            ))}
          </div>
        </div>

        {/* 4. My Next Adventures */}
        <div className="card" style={{ padding: 22, borderRadius: 20, background: '#fffbeb', border: '1.5px solid #fde68a' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 24 }}>🚀</span>
            <h3 style={{ font: '800 17px Manrope', color: '#854d0e', margin: 0 }}>
              My Next Adventures
            </h3>
          </div>
          <p style={{ fontSize: 13, color: '#92400e', margin: '0 0 14px 0' }}>
            Give sunlight to these topics with a fun game or quick read!
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {childReport.nextAdventures.map((adv, idx) => (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  background: '#ffffff',
                  borderRadius: 12,
                  border: '1px solid #fde68a',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 700, color: '#854d0e' }}>
                  {adv.actionText}
                </span>
                <Link
                  href={`/learn/${activeCourse.modules[idx % activeCourse.modules.length].id}`}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 8,
                    background: '#fef3c7',
                    color: '#854d0e',
                    fontSize: 12,
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  Play ☀️
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. MISTAKE DETECTIVE */}
      <div className="card" style={{ padding: 24, borderRadius: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <span style={{ fontSize: 24 }}>🔍</span>
          <h3 style={{ font: '800 18px Manrope', color: '#142a1f', margin: 0 }}>
            Mistake Detective
          </h3>
        </div>
        <p className="subtle" style={{ margin: '0 0 16px 0', fontSize: 13 }}>
          Mistakes are secret clues that help your brain grow stronger! Here are your latest clues:
        </p>

        {recentMistakes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 24, color: '#64748b', fontSize: 13 }}>
            🎉 No recent mistakes found! You are blooming wonderfully!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recentMistakes.map((m, idx) => (
              <div
                key={idx}
                style={{
                  padding: '12px 16px',
                  borderRadius: 12,
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: '#0284c7' }}>
                      {m.moduleTitle}
                    </span>
                    <span style={{ fontSize: 12, color: '#64748b' }}>•</span>
                    <strong style={{ fontSize: 13, color: '#1e293b' }}>{m.concept}</strong>
                  </div>
                  <div style={{ fontSize: 13, color: '#b45309', marginTop: 4 }}>
                    💡 <em>{m.whyWrong}</em>
                  </div>
                </div>

                <Link
                  href={`/learn/${m.moduleId}`}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 10,
                    background: '#e0f2fe',
                    color: '#0369a1',
                    fontSize: 12,
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  Check Lesson <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 6. MY WEEK IN A PICTURE */}
      <div className="card" style={{ padding: 24, borderRadius: 20, marginBottom: 24 }}>
        <h3 style={{ font: '800 18px Manrope', color: '#142a1f', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>📊</span>
          <span>My Week in a Picture</span>
        </h3>
        <p className="subtle" style={{ margin: '0 0 20px 0', fontSize: 13 }}>
          Your learning snapshot: days active, topics bloomed and game time played this week.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {/* Days Active */}
          <div
            style={{
              padding: 20,
              borderRadius: 16,
              background: '#f0fdf4',
              border: '1.5px solid #86efac',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 6 }}>📅</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#166534' }}>5 / 7</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#15803d', marginTop: 4 }}>
              Happy Learning Days
            </div>
          </div>

          {/* Quizzes Bloomed */}
          <div
            style={{
              padding: 20,
              borderRadius: 16,
              background: '#fdf2f8',
              border: '1.5px solid #fbcfe8',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 6 }}>🌸</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#9d174d' }}>{blooming}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#be185d', marginTop: 4 }}>
              Bloomed Topics
            </div>
          </div>

          {/* Game Learning Time */}
          <div
            style={{
              padding: 20,
              borderRadius: 16,
              background: '#fffbeb',
              border: '1.5px solid #fde68a',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 6 }}>🎮</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#854d0e' }}>
              {Math.floor(secondsUsed / 60)} / {Math.floor(totalAllowedSeconds / 60)}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#92400e', marginTop: 4 }}>
              Game Learning Time (mins)
            </div>
            <div style={{ fontSize: 11, color: '#a16207', marginTop: 4 }}>
              {secondsUsed >= totalAllowedSeconds ? 'Daily limit reached — great work! 🌟' : `${Math.max(0, Math.floor((totalAllowedSeconds - secondsUsed) / 60))} mins remaining today`}
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
