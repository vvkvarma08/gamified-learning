'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  GraduationCap,
  House,
  Library as LibraryIcon,
  Lightbulb,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { browserSupabase } from '@/lib/supabase-browser';
import { shouldSkipLogin, DEFAULT_DEV_USER } from '@/lib/dev-auth';
import { useStore, computeOverallStats } from '@/lib/store';
import { ProfileMenu, type ProfileData } from '@/components/profile-menu';
import { SessionHeartbeat } from '@/components/session-heartbeat';

const links = [
  ['Home', '/', House],
  ['Subjects', '/courses', BookOpen],
  ['My Growth', '/mastery', Target],
  ['Helper', '/tutor', Lightbulb],
  ['Library', '/library', LibraryIcon],
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const storeProfile = useStore((s) => s.profile);
  const stats = useStore(computeOverallStats);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const [profileData, setProfileData] = useState<ProfileData>({
    userId: storeProfile?.userId || (shouldSkipLogin() ? DEFAULT_DEV_USER.id : ''),
    name: storeProfile?.name || 'Student',
    email: storeProfile?.email || (shouldSkipLogin() ? DEFAULT_DEV_USER.email : ''),
    role: (storeProfile as any)?.role || 'student',
    grade: storeProfile?.grade || 6,
    language: storeProfile?.language || 'en',
    parentEmail: storeProfile?.parentEmail || '',
  });

  useEffect(() => {
    if (shouldSkipLogin()) {
      setProfileData({
        userId: storeProfile?.userId || DEFAULT_DEV_USER.id,
        name: storeProfile?.name || DEFAULT_DEV_USER.full_name || 'Student',
        email: storeProfile?.email || DEFAULT_DEV_USER.email,
        role: (storeProfile as any)?.role || 'student',
        grade: storeProfile?.grade || 6,
        language: storeProfile?.language || 'en',
        parentEmail: storeProfile?.parentEmail || '',
      });
      return;
    }

    const sb = browserSupabase();
    if (!sb) return;
    sb.auth
      .getUser()
      .then(async ({ data: { user } }) => {
        if (!user) {
          setProfileData({
            userId: storeProfile?.userId || '',
            name: storeProfile?.name || 'Student',
            email: storeProfile?.email || '',
            role: (storeProfile as any)?.role || 'student',
            grade: storeProfile?.grade || 6,
            language: storeProfile?.language || 'en',
            parentEmail: storeProfile?.parentEmail || '',
          });
          return;
        }
        const { data } = await sb
          .from('profiles')
          .select('full_name,username,email,grade,language,parent_email,role')
          .eq('id', user.id)
          .maybeSingle();

        setProfileData({
          userId: user.id,
          name: data?.full_name || data?.username || user.user_metadata?.full_name || storeProfile?.name || 'Student',
          email: data?.email || user.email || storeProfile?.email || '',
          role: data?.role || (storeProfile as any)?.role || 'student',
          grade: data?.grade || storeProfile?.grade || 6,
          language: data?.language || storeProfile?.language || 'en',
          parentEmail: data?.parent_email || storeProfile?.parentEmail || '',
        });
      })
      .catch(() => {});
  }, [storeProfile]);

  const isLinkActive = (href: string) =>
    href === '/library'
      ? path.startsWith('/library')
      : href === '/courses'
      ? path.startsWith('/courses') || path.startsWith('/learn') || path.startsWith('/quiz') || path.startsWith('/result') || path.startsWith('/roadmap')
      : path === href;

  const currentLabel =
    links.find((x) => (x[1] === '/library' ? path.startsWith('/library') : x[1] === path))?.[0] ||
    (path.startsWith('/learn')
      ? 'Learning Module'
      : path.startsWith('/quiz')
      ? 'Concept Check'
      : path.startsWith('/result')
      ? 'Assessment Result'
      : path.startsWith('/roadmap')
      ? 'Learning Plan'
      : path.startsWith('/admin')
      ? 'Admin Portal'
      : path.startsWith('/teacher')
      ? 'Teacher Portal'
      : path === '/profile'
      ? 'Profile'
      : 'Learn');

  const mobileLinks = links;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/">
          <span className="brand-mark">🌿</span>PlayNexa
        </Link>
        <div className="nav-caption">MY LEARNING GARDEN</div>
        {links.map(([name, href, Icon]) => (
          <Link
            key={name}
            href={href}
            className={'nav-link ' + (isLinkActive(href) ? 'active' : '')}
          >
            <Icon size={17} />
            {name}
          </Link>
        ))}

        {(profileData.role === 'teacher' || profileData.role === 'admin') && (
          <div style={{ marginTop: 16 }}>
            <div className="nav-caption">STAFF PORTAL</div>
            <Link
              href="/teacher"
              className={'nav-link ' + (path.startsWith('/teacher') ? 'active' : '')}
            >
              <GraduationCap size={17} />
              Teacher Portal
            </Link>
            {profileData.role === 'admin' && (
              <Link
                href="/admin"
                className={'nav-link ' + (path.startsWith('/admin') ? 'active' : '')}
              >
                <ShieldCheck size={17} />
                Admin Portal
              </Link>
            )}
          </div>
        )}
        <div className="sidebar-bottom">
          <div className="garden-card">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#1e3e32', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>🌸</span> My Garden
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: '#237b5c' }}>
              {stats.hasData ? `${stats.passedModulesCount} of 10 bloomed` : '0 of 10 bloomed'}
            </div>
            <div className="subtle" style={{ fontSize: 11, marginTop: 4 }}>
              {stats.hasData ? 'Keep watering your plants!' : 'Take your first adventure'}
            </div>
            <div className="progress-track" style={{ marginTop: 8 }}>
              <div
                className="progress-fill"
                style={{ width: `${stats.hasData ? Math.min(100, (stats.passedModulesCount / 10) * 100) : 0}%`, background: '#237b5c' }}
              />
            </div>
          </div>
        </div>
      </aside>
      <main className="main">
        <div className="topline">
          <div className="breadcrumb">
            PlayNexa <span style={{ padding: '0 8px' }}> / </span> {currentLabel}
          </div>
          <ProfileMenu data={profileData} />
        </div>
        {!isOnline && (
          <div style={{
            background: '#fff9c4',
            border: '1px solid #fbc02d',
            color: '#7f6000',
            padding: '10px 16px',
            borderRadius: 12,
            margin: '12px 16px',
            fontSize: 13,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}>
            <span>🌱</span> You are learning offline right now. Don&apos;t worry! Your garden notes and games still work.
          </div>
        )}
        <SessionHeartbeat />
        {children}
      </main>
      <nav className="mobile-nav">
        {mobileLinks.map(([name, href, Icon]) => (
          <Link key={name} href={href} className={isLinkActive(href) ? 'active' : ''}>
            <Icon size={18} />
            <span>{name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
