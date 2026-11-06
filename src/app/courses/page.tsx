'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sprout } from 'lucide-react';
import { Shell } from '@/components/shell';
import { courses } from '@/lib/curriculum';
import { useStore, computeCourseProgress } from '@/lib/store';

export default function Courses() {
  const store = useStore();
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Core', 'Languages', 'Practical Skills'];

  // Single curriculum base (English only, no Class switcher)
  const list = courses.filter((c) => filter === 'All' || c.category === filter);

  return (
    <Shell>
      <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#16a34a' }}>
        <Sprout size={16} />
        Your Magical Learning Garden
      </div>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginBottom: 8 }}>
        <div>
          <h1 className="page-title" style={{ margin: 0 }}>
            School Subjects
          </h1>
          <div className="subtle" style={{ marginTop: 4 }}>
            Every subject is a garden. Water your plants with lessons and watch them bloom!
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="filters" style={{ margin: '20px 0 24px 0' }}>
        {categories.map((c) => (
          <button
            key={c}
            className={'filter ' + (filter === c ? 'selected' : '')}
            onClick={() => setFilter(c)}
            style={{ borderRadius: 12, padding: '7px 16px', fontSize: 13 }}
          >
            {c === 'All'
              ? 'All Subjects'
              : c === 'Core'
              ? 'Core Subjects'
              : c === 'Languages'
              ? 'Languages'
              : 'Practical Skills'}
          </button>
        ))}
      </div>

      {/* Subject Cards Grid */}
      <div className="grid course-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
        {list.map((c) => {
          const prog = computeCourseProgress(store, c.id);
          const buddy = c.buddy;

          return (
            <Link
              className="card course-card"
              href={'/courses/' + c.id}
              key={c.id}
              style={{
                borderRadius: 18,
                padding: 22,
                border: `2px solid ${c.borderColor}`,
                background: `linear-gradient(180deg, #ffffff 0%, ${c.bgColor} 100%)`,
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <span
                    className="course-icon"
                    style={{
                      background: c.color,
                      color: '#fff',
                      width: 52,
                      height: 52,
                      fontSize: 24,
                      borderRadius: 16,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                    }}
                  >
                    {c.icon}
                  </span>

                  {/* Buddy Tag */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      background: '#ffffff',
                      border: `1px solid ${c.borderColor}`,
                      padding: '4px 10px',
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 600,
                      color: c.color,
                    }}
                  >
                    <span>{buddy.avatarSvg}</span>
                    <span>{buddy.name.en}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 8px 0', color: '#1a2e22' }}>
                  {c.title.en}
                </h3>

                <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.5, margin: 0, minHeight: 40 }}>
                  {c.description.en}
                </p>
              </div>

              <div style={{ marginTop: 20 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    fontWeight: 600,
                    color: '#4b5563',
                    marginBottom: 8,
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Sprout size={14} color={c.color} />
                    10 garden plants
                  </span>
                  <span style={{ color: prog.passed > 0 ? '#16a34a' : '#6b7280' }}>
                    {prog.passed > 0
                      ? `${prog.passed}/10 bloomed 🌸`
                      : 'Ready to grow'}{' '}
                    <ArrowUpRight size={13} style={{ verticalAlign: 'middle' }} />
                  </span>
                </div>

                <div className="progress-track" style={{ height: 9, borderRadius: 6, background: '#e5e7eb' }}>
                  <div
                    className="progress-fill"
                    style={{
                      width: `${prog.percentage}%`,
                      background: prog.passed > 0 ? c.color : '#cbd5e1',
                      borderRadius: 6,
                    }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Shell>
  );
}
