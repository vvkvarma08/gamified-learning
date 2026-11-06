'use client';

import { useState } from 'react';
import { ExternalLink, Search, Shield, BookOpen, Sparkles, Filter } from 'lucide-react';
import { Shell } from '@/components/shell';
import { books, type LibraryItem } from '@/lib/library-data';
import { useStore } from '@/lib/store';

export default function LibraryPage() {
  const store = useStore();
  const lang = store.profile?.language || 'en';

  const [search, setSearch] = useState('');
  const [activeSubject, setActiveSubject] = useState('All');

  const subjects = [
    'All',
    'Mathematics',
    'Science',
    'English',
    'Social Studies',
    'Computer Basics',
  ];

  const filteredBooks = books.filter((b) => {
    const matchesSubject = activeSubject === 'All' || b.subject === activeSubject;
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.source.toLowerCase().includes(q) ||
      b.subject.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q);
    return matchesSubject && matchesSearch;
  });

  return (
    <Shell>
      <div className="eyebrow" style={{ color: '#16a34a' }}>
        NATIONAL DIGITAL LIBRARY OF INDIA (NDLI)
      </div>
      <h1 className="page-title" style={{ margin: '4px 0 8px' }}>
        Digital Library & Open Resources
      </h1>
      <div className="subtle" style={{ margin: '0 0 20px', fontSize: 14 }}>
        Free, verified, child-safe textbooks and reference materials curated from the National Digital Library of India (NDLI).
      </div>

      {/* Parent Safety Reminder Banner */}
      <div
        style={{
          padding: '14px 18px',
          borderRadius: 16,
          background: '#f0fdf4',
          border: '1.5px solid #86efac',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: '#dcfce7',
            display: 'grid',
            placeItems: 'center',
            color: '#15803d',
            flexShrink: 0,
          }}
        >
          <Shield size={20} />
        </div>
        <div style={{ fontSize: 13, color: '#166534', lineHeight: 1.5 }}>
          <strong>Verified Open Resources:</strong>{' '}
          All resources open official, free educational searches on the National Digital Library of India (NDLI, IIT Kharagpur / Ministry of Education, Govt. of India).
        </div>
      </div>

      {/* Search and Filters */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
        <div style={{ position: 'relative', maxWidth: 460 }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#94a3b8',
            }}
          />
          <input
            type="text"
            placeholder="Search by title, subject, or source..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 14px 12px 38px',
              borderRadius: 12,
              border: '1.5px solid #cbd5e1',
              background: '#fff',
              fontSize: 14,
              fontFamily: 'inherit',
              color: '#0f172a',
              outline: 'none',
            }}
          />
        </div>

        {/* Subject Pills */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6 }}>
          {subjects.map((sub) => {
            const isSelected = activeSubject === sub;
            return (
              <button
                key={sub}
                onClick={() => setActiveSubject(sub)}
                style={{
                  minHeight: 40,
                  padding: '6px 16px',
                  borderRadius: 12,
                  border: isSelected ? '2px solid #16a34a' : '1px solid #cbd5e1',
                  background: isSelected ? '#dcfce7' : '#ffffff',
                  color: isSelected ? '#15803d' : '#475569',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {sub}
              </button>
            );
          })}
        </div>
      </div>

      {/* Books Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 18 }}>
        {filteredBooks.map((item) => (
          <div
            key={item.id}
            className="card"
            style={{
              borderRadius: 20,
              padding: 22,
              border: '1.5px solid #e2e8f0',
              background: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
              boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              {/* Top row: Subject badge + emoji */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    padding: '4px 10px',
                    borderRadius: 20,
                    background: item.color,
                    color: '#0f172a',
                  }}
                >
                  {item.subject} · {item.type}
                </span>
                <span style={{ fontSize: 26 }}>{item.emoji}</span>
              </div>

              {/* Title */}
              <h3 style={{ font: '800 17px Manrope', color: '#0f172a', margin: '0 0 6px 0', lineHeight: 1.3 }}>
                {item.title}
              </h3>

              {/* Source */}
              <div style={{ fontSize: 12, fontWeight: 700, color: '#16a34a', marginBottom: 8 }}>
                {item.source}
              </div>

              {/* Description */}
              <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.5 }}>
                {item.description}
              </p>
            </div>

            {/* Bottom row: Open Book Button + Safety note */}
            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button"
                  style={{
                    minHeight: 44,
                    padding: '10px 18px',
                    borderRadius: 12,
                    background: '#16a34a',
                    borderColor: '#16a34a',
                    fontSize: 13,
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <BookOpen size={15} />
                  <span>Open Resource</span>
                  <ExternalLink size={13} />
                </a>

                <span style={{ fontSize: 11, color: '#94a3b8', fontStyle: 'italic' }}>
                  opens external site ↗
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}
