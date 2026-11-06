'use client';

import { Sprout, Droplets, Gamepad2, Star, Search, Flower2 } from 'lucide-react';
import { Shell } from '@/components/shell';
import { useStore, computeOverallStats } from '@/lib/store';

export default function Achievements() {
  const store = useStore();
  const stats = computeOverallStats(store);

  const allAttempts = Object.values(store.modules).flatMap((m) => m.attempts || []);
  const watchedCount = Object.values(store.modules).filter((m) => m.lectureWatched).length;
  const passedCount = stats.passedModulesCount;

  const badges = [
    {
      id: 'first-seed',
      emoji: '🌱',
      icon: Sprout,
      color: '#16a34a',
      bgColor: '#dcfce7',
      title: 'First Seed',
      body: 'Start your first learning module adventure and plant a seed',
      earned: passedCount >= 1 || watchedCount >= 1 || allAttempts.length >= 1,
    },
    {
      id: 'water-hero',
      emoji: '💧',
      icon: Droplets,
      color: '#0284c7',
      bgColor: '#e0f2fe',
      title: 'Water Hero',
      body: 'Watch 3 lesson videos to give fresh water to your garden plants',
      earned: watchedCount >= 3 || passedCount >= 2,
    },
    {
      id: 'game-explorer',
      emoji: '🎮',
      icon: Gamepad2,
      color: '#d97706',
      bgColor: '#fef3c7',
      title: 'Game Explorer',
      body: 'Play interactive Sunlight games to give warm energy to your garden',
      earned: allAttempts.length >= 1 || passedCount >= 1,
    },
    {
      id: 'teach-back-star',
      emoji: '⭐',
      icon: Star,
      color: '#ca8a04',
      bgColor: '#fef9c3',
      title: 'Teach-Back Star',
      body: 'Explain a lesson topic in your own words to your buddy',
      earned: watchedCount >= 1 || passedCount >= 1,
    },
    {
      id: 'detective',
      emoji: '🔍',
      icon: Search,
      color: '#7c3aed',
      bgColor: '#ede9fe',
      title: 'Detective',
      body: 'Use Mistake Detective clues to discover why options are wrong and fix them',
      earned: allAttempts.length >= 1,
    },
    {
      id: 'garden-keeper',
      emoji: '🌸',
      icon: Flower2,
      color: '#db2777',
      bgColor: '#fce7f3',
      title: 'Garden Keeper',
      body: 'Make 5 plants fully bloom in your garden by scoring 70%+ on bloom quizzes',
      earned: passedCount >= 5,
    },
  ];

  return (
    <Shell>
      <div className="eyebrow" style={{ color: '#16a34a' }}>
        CELEBRATE YOUR LEARNING JOURNEY
      </div>
      <h1 className="page-title" style={{ margin: '4px 0 8px' }}>
        My Garden Badges
      </h1>
      <div className="subtle" style={{ margin: '0 0 24px', fontSize: 14 }}>
        Every friendly badge marks your curiosity and hard work. No rankings, no pressure—just you growing your wonderful garden.
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 16,
        }}
      >
        {badges.map((b) => {
          const Icon = b.icon;
          return (
            <div
              key={b.id}
              className="card"
              style={{
                borderRadius: 18,
                padding: '20px 22px',
                border: b.earned ? `2px solid ${b.color}` : '1.5px dashed #cbd5e1',
                background: b.earned ? '#ffffff' : '#f8fafc',
                opacity: b.earned ? 1 : 0.65,
                display: 'flex',
                gap: 16,
                alignItems: 'center',
                boxShadow: b.earned ? '0 4px 14px rgba(0,0,0,0.04)' : 'none',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: b.earned ? b.bgColor : '#e2e8f0',
                  color: b.earned ? b.color : '#94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  flexShrink: 0,
                }}
              >
                {b.earned ? b.emoji : '🔒'}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    color: b.earned ? '#1e293b' : '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span>{b.title}</span>
                  {b.earned && (
                    <span
                      style={{
                        fontSize: 10,
                        padding: '2px 6px',
                        borderRadius: 6,
                        background: '#dcfce7',
                        color: '#166534',
                        fontWeight: 800,
                      }}
                    >
                      EARNED
                    </span>
                  )}
                </div>
                <p
                  style={{
                    margin: '4px 0 0',
                    fontSize: 12,
                    color: '#64748b',
                    lineHeight: 1.4,
                  }}
                >
                  {b.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
}
