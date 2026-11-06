'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Sparkles,
  BookOpen,
  Gamepad2,
  Wrench,
} from 'lucide-react';
import { Shell } from '@/components/shell';
import { getModuleById } from '@/lib/curriculum';
import { useStore, setModuleChecklist } from '@/lib/store';

export default function RoadmapPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const store = useStore();

  const entry = getModuleById(id);
  if (!entry) notFound();

  const { module: modDef } = entry;
  const modState = store.modules[id];

  const defaultChecklist = { day1: false, day2: false, day3: false };
  const currentChecklist = modState?.checklist || defaultChecklist;
  const [checklist, setLocalChecklist] = useState(currentChecklist);

  useEffect(() => {
    if (modState?.checklist) {
      setLocalChecklist(modState.checklist);
    }
  }, [modState?.checklist]);

  const toggleDay = (day: 'day1' | 'day2' | 'day3') => {
    const updated = { ...checklist, [day]: !checklist[day] };
    setLocalChecklist(updated);
    setModuleChecklist(id, updated);
  };

  const completedDays = [checklist.day1, checklist.day2, checklist.day3].filter(Boolean).length;

  return (
    <Shell>
      {/* Top Breadcrumb */}
      <div style={{ marginBottom: 16 }}>
        <Link
          href={`/learn/${id}`}
          className="subtle"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}
        >
          <ArrowLeft size={14} /> Back to {modDef.title.en}
        </Link>
      </div>

      <div className="eyebrow" style={{ color: '#0284c7' }}>
        FIX-IT CORNER · MY 3-DAY PLAN
      </div>
      <h1 className="page-title" style={{ margin: '4px 0 8px' }}>
        My 3-Day Learning Plan
      </h1>
      <div className="subtle" style={{ margin: '0 0 24px', fontSize: 14 }}>
        A kind, 3-step adventure to nurture {modDef.title.en} with lessons and games!
      </div>

      {/* Progress Card */}
      <div
        className="card"
        style={{
          padding: 24,
          borderRadius: 20,
          background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
          border: '1.5px solid #bae6fd',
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
              width: 56,
              height: 56,
              borderRadius: 16,
              background: '#0284c7',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Wrench size={26} />
          </div>
          <div>
            <h3 style={{ font: '800 18px Manrope', color: '#0369a1', margin: 0 }}>
              {completedDays} of 3 Days Completed
            </h3>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#0284c7' }}>
              {completedDays === 3
                ? 'All done! You are ready to bloom!'
                : 'Take one fun step each day to nurture your plant.'}
            </p>
          </div>
        </div>

        <Link
          href={`/quiz/${id}`}
          className="button"
          style={{
            minHeight: 44,
            padding: '10px 22px',
            borderRadius: 12,
            background: '#16a34a',
            borderColor: '#16a34a',
            fontSize: 14,
            fontWeight: 800,
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Sparkles size={16} />
          <span>Try Bloom Quiz 🌸</span>
        </Link>
      </div>

      {/* 3 Days Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* DAY 1: Lesson & Water */}
        <div
          className="card"
          style={{
            padding: 22,
            borderRadius: 18,
            border: checklist.day1 ? '2px solid #86efac' : '1.5px solid #cbd5e1',
            background: checklist.day1 ? '#f0fdf4' : '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              onClick={() => toggleDay('day1')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              aria-label="Toggle Day 1"
            >
              {checklist.day1 ? (
                <CheckCircle2 size={32} color="#16a34a" />
              ) : (
                <Circle size={32} color="#94a3b8" />
              )}
            </button>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#0284c7', textTransform: 'uppercase' }}>
                  Day 1 · Water The Plant 💧
                </span>
              </div>
              <h4 style={{ font: '800 16px Manrope', color: '#0f172a', margin: '0 0 4px 0' }}>
                Watch Video Lesson & Read Concept Clues
              </h4>
              <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>
                Relax and watch the short video explainer with real-life examples (10 mins).
              </p>
            </div>
          </div>

          <Link
            href={`/learn/${id}`}
            className="button"
            style={{
              minHeight: 42,
              padding: '8px 18px',
              borderRadius: 10,
              background: '#0284c7',
              borderColor: '#0284c7',
              fontSize: 13,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <BookOpen size={14} />
            <span>Open Lesson 🎬</span>
          </Link>
        </div>

        {/* DAY 2: Sunlight Game */}
        <div
          className="card"
          style={{
            padding: 22,
            borderRadius: 18,
            border: checklist.day2 ? '2px solid #86efac' : '1.5px solid #cbd5e1',
            background: checklist.day2 ? '#f0fdf4' : '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              onClick={() => toggleDay('day2')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              aria-label="Toggle Day 2"
            >
              {checklist.day2 ? (
                <CheckCircle2 size={32} color="#16a34a" />
              ) : (
                <Circle size={32} color="#94a3b8" />
              )}
            </button>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#d97706', textTransform: 'uppercase' }}>
                  Day 2 · Sunlight Game ☀️
                </span>
              </div>
              <h4 style={{ font: '800 16px Manrope', color: '#0f172a', margin: '0 0 4px 0' }}>
                Play Sunlight Learning Game
              </h4>
              <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>
                Play the interactive learning game. Mistakes show kind hints to guide you!
              </p>
            </div>
          </div>

          <Link
            href={`/learn/${id}`}
            className="button"
            style={{
              minHeight: 42,
              padding: '8px 18px',
              borderRadius: 10,
              background: '#d97706',
              borderColor: '#d97706',
              fontSize: 13,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Gamepad2 size={14} />
            <span>Play Game 🎮</span>
          </Link>
        </div>

        {/* DAY 3: Bloom Quiz */}
        <div
          className="card"
          style={{
            padding: 22,
            borderRadius: 18,
            border: checklist.day3 ? '2px solid #86efac' : '1.5px solid #cbd5e1',
            background: checklist.day3 ? '#f0fdf4' : '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              onClick={() => toggleDay('day3')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              aria-label="Toggle Day 3"
            >
              {checklist.day3 ? (
                <CheckCircle2 size={32} color="#16a34a" />
              ) : (
                <Circle size={32} color="#94a3b8" />
              )}
            </button>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>
                  Day 3 · Plant Bloom Time 🌸
                </span>
              </div>
              <h4 style={{ font: '800 16px Manrope', color: '#0f172a', margin: '0 0 4px 0' }}>
                Take The 10-Question Bloom Quiz
              </h4>
              <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>
                Score 70% or higher to make your garden plant fully bloom!
              </p>
            </div>
          </div>

          <Link
            href={`/quiz/${id}`}
            className="button"
            style={{
              minHeight: 42,
              padding: '8px 18px',
              borderRadius: 10,
              background: '#16a34a',
              borderColor: '#16a34a',
              fontSize: 13,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Sparkles size={14} />
            <span>Start Quiz 🌸</span>
          </Link>
        </div>
      </div>
    </Shell>
  );
}
