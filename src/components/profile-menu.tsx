'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Copy, Check, Edit3, LogOut } from 'lucide-react';
import { browserSupabase } from '@/lib/supabase-browser';

export interface ProfileData {
  userId: string;
  name: string;
  email: string;
  role?: string;
  grade?: number;
  language?: string;
  parentEmail?: string;
  classCode?: string;
}

interface ProfileMenuProps {
  data: ProfileData;
}

export function ProfileMenu({ data }: ProfileMenuProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on outside click or Esc
  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleCopyId = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!data.userId || data.userId === 'Not provided') return;
    try {
      await navigator.clipboard.writeText(data.userId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleSignOut = async () => {
    try {
      const sb = browserSupabase();
      if (sb) {
        await sb.auth.signOut();
      }
    } catch {}
    window.location.href = '/auth';
  };

  const initial = (data.name || 'S').charAt(0).toUpperCase();

  const truncatedId =
    data.userId && data.userId.length > 16
      ? `${data.userId.slice(0, 8)}...${data.userId.slice(-6)}`
      : data.userId || 'Not provided';

  const rows = [
    { label: 'Name', value: data.name || 'Student' },
    { label: 'Language', value: 'English' },
    { label: 'Parent Email', value: data.parentEmail || data.email || 'Not provided' },
  ];

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <button
        type="button"
        className="user-chip"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          textAlign: 'left',
          font: 'inherit',
          color: 'inherit',
        }}
      >
        <span>Welcome, {data.name || 'Student'}</span>
        <span className="avatar">{initial}</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Profile Details"
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            right: 0,
            width: 320,
            maxWidth: '92vw',
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: 14,
            boxShadow: '0 12px 30px -4px rgba(0, 0, 0, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.08)',
            padding: '18px 20px',
            zIndex: 100,
            animation: 'fadeIn 0.15s ease-out',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, paddingBottom: 14, borderBottom: '1px solid #f1f5f9' }}>
            <span className="avatar" style={{ width: 42, height: 42, fontSize: 16, background: '#237b5c', color: '#ffffff' }}>
              {initial}
            </span>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {data.name || 'Student'}
              </div>
              <div style={{ fontSize: 12, color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {data.email || 'Not provided'}
              </div>
              <div style={{ marginTop: 4 }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '2px 8px',
                    borderRadius: 6,
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    background:
                      data.role === 'admin'
                        ? '#eff6ff'
                        : data.role === 'teacher'
                        ? '#f0fdf4'
                        : '#f8fafc',
                    color:
                      data.role === 'admin'
                        ? '#1d4ed8'
                        : data.role === 'teacher'
                        ? '#15803d'
                        : '#475569',
                    border:
                      data.role === 'admin'
                        ? '1px solid #bfdbfe'
                        : data.role === 'teacher'
                        ? '1px solid #bbf7d0'
                        : '1px solid #e2e8f0',
                  }}
                >
                  {data.role === 'admin' ? 'Administrator' : data.role === 'teacher' ? 'Teacher' : 'Student'}
                </span>
              </div>
            </div>
          </div>

          {(data.role === 'teacher' || data.role === 'admin') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid #f1f5f9' }}>
              {data.role === 'admin' && (
                <Link
                  href="/admin"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 12px',
                    borderRadius: 8,
                    background: '#eff6ff',
                    color: '#1d4ed8',
                    fontWeight: 700,
                    fontSize: 12,
                    textDecoration: 'none',
                  }}
                >
                  <span>🛡️</span> Admin Dashboard
                </Link>
              )}
              <Link
                href="/teacher"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: '#f0fdf4',
                  color: '#15803d',
                  fontWeight: 700,
                  fontSize: 12,
                  textDecoration: 'none',
                }}
              >
                <span>👩‍🏫</span> Teacher Portal
              </Link>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 13 }}>
            {/* 1. User ID (monospace + copy) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                User ID
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span
                  title={data.userId}
                  style={{
                    fontFamily: 'monospace',
                    fontSize: 12,
                    background: '#f1f5f9',
                    padding: '2px 6px',
                    borderRadius: 4,
                    color: '#334155',
                  }}
                >
                  {truncatedId}
                </span>
                {data.userId && data.userId !== 'Not provided' && (
                  <button
                    type="button"
                    onClick={handleCopyId}
                    title="Copy User ID"
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '4px',
                      cursor: 'pointer',
                      color: copied ? '#059669' : '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                )}
              </div>
            </div>

            {/* 2-5: Name, Email, College, Phone */}
            {rows.map((row) => (
              <div
                key={row.label}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}
              >
                <span style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', flexShrink: 0, marginTop: 1 }}>
                  {row.label}
                </span>
                <span
                  style={{
                    fontWeight: 500,
                    color: row.value === 'Not provided' ? '#94a3b8' : '#0f172a',
                    textAlign: 'right',
                    wordBreak: 'break-word',
                  }}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Footer actions */}
          <div
            style={{
              display: 'flex',
              gap: 8,
              marginTop: 18,
              paddingTop: 14,
              borderTop: '1px solid #f1f5f9',
            }}
          >
            <Link
              href="/profile"
              className="button secondary"
              style={{ flex: 1, padding: '8px 12px', fontSize: 12, justifyContent: 'center' }}
            >
              <Edit3 size={13} /> Edit profile
            </Link>
            <button
              type="button"
              className="button ghost"
              onClick={handleSignOut}
              style={{ flex: 1, padding: '8px 12px', fontSize: 12, justifyContent: 'center', color: '#dc2626', borderColor: '#fee2e2' }}
            >
              <LogOut size={13} /> Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
