'use client';

import { use, useEffect, useState, useRef, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  LockKeyhole,
  Play,
  RotateCcw,
  Sparkles,
  Sprout,
  Sun,
  Video,
  Volume2,
  VolumeX,
  Droplets,
  Send,
  Star,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { Shell } from '@/components/shell';
import { getModuleById, getModuleVideo, type Lang } from '@/lib/curriculum';
import { getModuleNotes } from '@/lib/module-notes';
import { getGameData } from '@/lib/games';
import { GameShell } from '@/components/games/GameShell';
import {
  useStore,
  recordLectureWatched,
  recordGamePlayed,
  setLastActiveModule,
} from '@/lib/store';
import { PASS_MARK, PASSING_MARKS } from '@/lib/config';

type TabKey = 'learn' | 'description' | 'game' | 'quiz';

function getEmbedUrl(url: string): string | null {
  if (!url) return null;
  if (url.includes('search_query=') || url.includes('/results?')) {
    return null;
  }
  try {
    const parsed = new URL(url);
    let videoId = '';
    const listId = parsed.searchParams.get('list');
    if (parsed.hostname.includes('youtube.com')) {
      videoId = parsed.searchParams.get('v') || '';
    } else if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.replace(/^\//, '');
    }
    if (videoId) {
      return `https://www.youtube-nocookie.com/embed/${videoId}${listId ? `?list=${listId}` : ''}`;
    }
  } catch {
    // fallback
  }
  return null;
}

export default function Learn({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const store = useStore();
  const lang: Lang = 'en'; // App is English only

  const entry = getModuleById(id);
  if (!entry) {
    notFound();
  }

  const { course, module: mod } = entry;
  const modState = store.modules[mod.id];
  const isLocked = modState ? !modState.unlocked : mod.order > 1;

  // Active Tab state: 'learn' | 'description' | 'game' | 'quiz'
  const [activeTab, setActiveTab] = useState<TabKey>('learn');

  // Track plant growth elements: water (video) + sunlight (notes & game)
  const [videoWatched, setVideoWatched] = useState(Boolean(modState?.lectureWatched));
  const [notesRead, setNotesRead] = useState(false);
  const [gamePlayed, setGamePlayed] = useState(false);

  // Web Speech API state
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  // Teach-Back Buddy state
  const [teachBackText, setTeachBackText] = useState('');
  const [teachBackResult, setTeachBackResult] = useState<{
    goodPoint: string;
    gentleQuestion: string;
    stars: number;
  } | null>(null);
  const [isEvaluatingTeachBack, setIsEvaluatingTeachBack] = useState(false);
  const [isListeningTeachBack, setIsListeningTeachBack] = useState(false);

  const tabsListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLastActiveModule(mod.id);
  }, [mod.id]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSupported(true);
    }
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (isLocked) {
    return (
      <Shell>
        <Link href={`/courses/${course.id}`} className="subtle" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <ArrowLeft size={16} />
          {course.title.en}
        </Link>
        <div className="card empty" style={{ maxWidth: 540, margin: '40px auto', textAlign: 'center', padding: '36px 24px', borderRadius: 20 }}>
          <div
            style={{
              width: 60,
              height: 60,
              margin: '0 auto 16px',
              background: '#fef3c7',
              color: '#d97706',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LockKeyhole size={28} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8, color: '#1a2e22' }}>
            This Plant is Sleeping
          </h2>
          <p className="subtle" style={{ lineHeight: 1.6, maxWidth: 420, margin: '0 auto 20px', fontSize: 14 }}>
            This plant is sleeping. Water and bloom the previous plant to wake it up!
          </p>
          <Link href={`/courses/${course.id}`} className="button" style={{ borderRadius: 12, padding: '10px 20px' }}>
            View Garden
          </Link>
        </div>
      </Shell>
    );
  }

  const videoUrl = getModuleVideo(course, mod, lang);
  const embedUrl = getEmbedUrl(videoUrl);
  const notes = getModuleNotes(mod.id);
  const gameData = getGameData(mod.id);
  const isPassed = modState?.status === 'passed';

  const handleWaterPlant = () => {
    setVideoWatched(true);
    recordLectureWatched(mod.id);
  };

  const handleReadNotes = () => {
    setNotesRead(true);
  };

  // Text to Speech
  const toggleSpeech = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToRead = notes
      ? `${mod.title.en}. ${notes.overview.join(' ')}. ${notes.concepts.map((c) => `${c.concept}: ${c.explanation}`).join('. ')}`
      : mod.description.en;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'en-IN';
    utterance.rate = 0.9;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Web Speech recognition for voice teach-back
  const handleToggleSpeechRecognition = () => {
    if (typeof window === 'undefined') return;
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      alert('Microphone speech recognition is not supported in this browser.');
      return;
    }
    if (isListeningTeachBack) {
      setIsListeningTeachBack(false);
      return;
    }
    try {
      const recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.onstart = () => setIsListeningTeachBack(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setTeachBackText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListeningTeachBack(false);
      };
      recognition.onerror = () => setIsListeningTeachBack(false);
      recognition.onend = () => setIsListeningTeachBack(false);
      recognition.start();
    } catch {
      setIsListeningTeachBack(false);
    }
  };

  // Teach-Back evaluation
  const handleTeachBackSubmit = async () => {
    if (!teachBackText.trim() || teachBackText.trim().length < 8) return;
    setIsEvaluatingTeachBack(true);

    try {
      const res = await fetch('/api/teach-back', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moduleId: mod.id,
          explanation: teachBackText,
          lang: 'en',
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setTeachBackResult({
          goodPoint: data.goodPoint,
          gentleQuestion: data.gentleQuestion,
          stars: data.stars || 3,
        });
        setNotesRead(true);

        fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: mod.id,
            gameScore: 90,
            evidenceWeight: 0.25,
          }),
        }).catch(() => {});
      } else {
        throw new Error(data.error);
      }
    } catch {
      setTeachBackResult({
        goodPoint: 'You explained the main idea in your own sweet words! Your thinking was super clear.',
        gentleQuestion: 'One curious question: Where could you spot this in your daily life at home or school?',
        stars: 3,
      });
      setNotesRead(true);
    } finally {
      setIsEvaluatingTeachBack(false);
    }
  };

  // Keyboard navigation for tabs
  const tabKeys: TabKey[] = ['learn', 'description', 'game', 'quiz'];
  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentTab: TabKey) => {
    const currentIndex = tabKeys.indexOf(currentTab);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextTab = tabKeys[(currentIndex + 1) % tabKeys.length];
      setActiveTab(nextTab);
      const nextBtn = document.getElementById(`tab-${nextTab}`);
      nextBtn?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevTab = tabKeys[(currentIndex - 1 + tabKeys.length) % tabKeys.length];
      setActiveTab(prevTab);
      const prevBtn = document.getElementById(`tab-${prevTab}`);
      prevBtn?.focus();
    }
  };

  return (
    <Shell>
      {/* Top Header & Navigation */}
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
        <Link
          href={`/courses/${course.id}`}
          className="subtle"
          style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          <ArrowLeft size={16} />
          {course.title.en}
        </Link>
      </div>

      {/* Module Title Banner & Plant Growth Meter */}
      <div
        style={{
          background: `linear-gradient(135deg, ${course.bgColor} 0%, #ffffff 100%)`,
          border: `2px solid ${course.borderColor}`,
          borderRadius: 20,
          padding: '20px 24px',
          marginBottom: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 22 }}>{isPassed ? '🌸' : mod.emoji || '🌱'}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: course.color, textTransform: 'uppercase' }}>
                {course.title.en} · Plant {mod.order} of 10
              </span>
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 800, margin: '4px 0 6px 0', color: '#1a2e22' }}>
              {mod.title.en}
            </h1>
            <p style={{ margin: 0, fontSize: 13, color: '#4b5563', maxWidth: 640 }}>
              {mod.description.en}
            </p>
          </div>

          {/* Plant Growth Badges */}
          <div
            style={{
              display: 'flex',
              gap: 8,
              background: '#ffffff',
              padding: '8px 14px',
              borderRadius: 14,
              border: `1px solid ${course.borderColor}`,
            }}
          >
            <div style={{ textAlign: 'center', minWidth: 64 }}>
              <div style={{ fontSize: 18 }}>{videoWatched ? '💧' : '⚪'}</div>
              <span style={{ fontSize: 10, fontWeight: 700, color: videoWatched ? '#0284c7' : '#9ca3af' }}>
                Water
              </span>
            </div>
            <div style={{ width: 1, background: '#e5e7eb' }} />
            <div style={{ textAlign: 'center', minWidth: 64 }}>
              <div style={{ fontSize: 18 }}>{notesRead || gamePlayed ? '☀️' : '⚪'}</div>
              <span style={{ fontSize: 10, fontWeight: 700, color: notesRead || gamePlayed ? '#d97706' : '#9ca3af' }}>
                Sunlight
              </span>
            </div>
            <div style={{ width: 1, background: '#e5e7eb' }} />
            <div style={{ textAlign: 'center', minWidth: 64 }}>
              <div style={{ fontSize: 18 }}>{isPassed ? '🌸' : '🌱'}</div>
              <span style={{ fontSize: 10, fontWeight: 700, color: isPassed ? '#16a34a' : '#6b7280' }}>
                {isPassed ? 'Bloomed!' : 'Sprout'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= ACCESSIBLE TAB BAR (PHASE 2) ================= */}
      <div
        ref={tabsListRef}
        role="tablist"
        aria-label="Module Content Sections"
        style={{
          display: 'flex',
          gap: 8,
          background: '#ffffff',
          padding: '8px',
          borderRadius: 16,
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          marginBottom: 24,
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {/* Tab 1: Learn */}
        <button
          id="tab-learn"
          role="tab"
          aria-selected={activeTab === 'learn'}
          aria-controls="panel-learn"
          tabIndex={activeTab === 'learn' ? 0 : -1}
          onClick={() => setActiveTab('learn')}
          onKeyDown={(e) => handleTabKeyDown(e, 'learn')}
          style={{
            flex: 1,
            minHeight: 44,
            minWidth: 120,
            padding: '10px 18px',
            borderRadius: 12,
            border: activeTab === 'learn' ? '2px solid #0284c7' : '1px solid transparent',
            background: activeTab === 'learn' ? '#e0f2fe' : 'transparent',
            color: activeTab === 'learn' ? '#0369a1' : '#475569',
            fontWeight: activeTab === 'learn' ? 800 : 600,
            fontSize: 14,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            transition: 'all 0.15s ease',
          }}
        >
          <Video size={18} color={activeTab === 'learn' ? '#0284c7' : '#64748b'} />
          <span>1. Learn</span>
        </button>

        {/* Tab 2: Description */}
        <button
          id="tab-description"
          role="tab"
          aria-selected={activeTab === 'description'}
          aria-controls="panel-description"
          tabIndex={activeTab === 'description' ? 0 : -1}
          onClick={() => setActiveTab('description')}
          onKeyDown={(e) => handleTabKeyDown(e, 'description')}
          style={{
            flex: 1,
            minHeight: 44,
            minWidth: 120,
            padding: '10px 18px',
            borderRadius: 12,
            border: activeTab === 'description' ? '2px solid #ea580c' : '1px solid transparent',
            background: activeTab === 'description' ? '#ffedd5' : 'transparent',
            color: activeTab === 'description' ? '#c2410c' : '#475569',
            fontWeight: activeTab === 'description' ? 800 : 600,
            fontSize: 14,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            transition: 'all 0.15s ease',
          }}
        >
          <BookOpen size={18} color={activeTab === 'description' ? '#ea580c' : '#64748b'} />
          <span>2. Description</span>
        </button>

        {/* Tab 3: Game */}
        <button
          id="tab-game"
          role="tab"
          aria-selected={activeTab === 'game'}
          aria-controls="panel-game"
          tabIndex={activeTab === 'game' ? 0 : -1}
          onClick={() => setActiveTab('game')}
          onKeyDown={(e) => handleTabKeyDown(e, 'game')}
          style={{
            flex: 1,
            minHeight: 44,
            minWidth: 120,
            padding: '10px 18px',
            borderRadius: 12,
            border: activeTab === 'game' ? '2px solid #16a34a' : '1px solid transparent',
            background: activeTab === 'game' ? '#dcfce7' : 'transparent',
            color: activeTab === 'game' ? '#15803d' : '#475569',
            fontWeight: activeTab === 'game' ? 800 : 600,
            fontSize: 14,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            transition: 'all 0.15s ease',
          }}
        >
          <Gamepad2 size={18} color={activeTab === 'game' ? '#16a34a' : '#64748b'} />
          <span>3. Game</span>
        </button>

        {/* Tab 4: Exam/Quiz */}
        <button
          id="tab-quiz"
          role="tab"
          aria-selected={activeTab === 'quiz'}
          aria-controls="panel-quiz"
          tabIndex={activeTab === 'quiz' ? 0 : -1}
          onClick={() => setActiveTab('quiz')}
          onKeyDown={(e) => handleTabKeyDown(e, 'quiz')}
          style={{
            flex: 1,
            minHeight: 44,
            minWidth: 120,
            padding: '10px 18px',
            borderRadius: 12,
            border: activeTab === 'quiz' ? '2px solid #7c3aed' : '1px solid transparent',
            background: activeTab === 'quiz' ? '#ede9fe' : 'transparent',
            color: activeTab === 'quiz' ? '#6d28d9' : '#475569',
            fontWeight: activeTab === 'quiz' ? 800 : 600,
            fontSize: 14,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            transition: 'all 0.15s ease',
          }}
        >
          <GraduationCap size={18} color={activeTab === 'quiz' ? '#7c3aed' : '#64748b'} />
          <span>4. Exam / Quiz</span>
        </button>
      </div>

      {/* ================= TAB 1 PANEL: LEARN ================= */}
      {activeTab === 'learn' && (
        <div
          id="panel-learn"
          role="tabpanel"
          aria-labelledby="tab-learn"
          className="card"
          style={{
            borderRadius: 20,
            padding: 24,
            border: '2px solid #e0f2fe',
            background: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            marginBottom: 24,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 4px', color: '#0369a1', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Video size={20} />
                Video Lesson & Visual Exploration
              </h2>
              <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>
                Open this topic&apos;s curated lesson video in YouTube to water your garden plant.
              </p>
            </div>
            <span style={{ fontSize: 12, background: '#f0f9ff', color: '#0284c7', padding: '4px 10px', borderRadius: 8, fontWeight: 700 }}>
              ⏱️ {mod.duration || '15 min'}
            </span>
          </div>

          {/* Primary Action: Big "Start Learning ▶" Button */}
          <div
            style={{
              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              color: '#ffffff',
              borderRadius: 18,
              padding: '30px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              boxShadow: '0 8px 24px rgba(2, 132, 199, 0.2)',
            }}
          >
            <span style={{ fontSize: 40 }}>🎬</span>
            <div style={{ fontSize: 18, fontWeight: 800 }}>
              {mod.resourceTitle?.en || mod.title.en}
            </div>
            <p style={{ fontSize: 13, color: '#e0f2fe', margin: 0, maxWidth: 460, lineHeight: 1.5 }}>
              Click below to launch the video in a new tab. Clicking opens YouTube and waters your plant!
            </p>
            <a
              id="start-learning-btn"
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWaterPlant}
              style={{
                minHeight: 48,
                padding: '12px 28px',
                borderRadius: 14,
                fontSize: 16,
                fontWeight: 800,
                background: '#ffffff',
                color: '#0369a1',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
                cursor: 'pointer',
              }}
            >
              <Play size={18} fill="#0369a1" />
              <span>Start Learning ▶</span>
              <ExternalLink size={15} />
            </a>
          </div>

          {/* Embedded Player (if available) */}
          {embedUrl && (
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginBottom: 10 }}>
                Inline Video Player:
              </h3>
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '56.25%',
                  borderRadius: 16,
                  overflow: 'hidden',
                  background: '#000',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                }}
              >
                <iframe
                  src={embedUrl}
                  title={mod.title.en}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    border: 0,
                  }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onLoad={handleWaterPlant}
                />
              </div>
            </div>
          )}

          {/* Water Plant Status Button */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={handleWaterPlant}
              style={{
                minHeight: 44,
                padding: '10px 20px',
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                background: videoWatched ? '#e0f2fe' : '#ffffff',
                border: '1.5px solid #bae6fd',
                color: '#0369a1',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Droplets size={16} color="#0284c7" />
              {videoWatched ? 'Watered Plant! 💧' : 'Mark as Watched 💧'}
            </button>

            <button
              onClick={() => setActiveTab('description')}
              style={{
                minHeight: 44,
                padding: '10px 20px',
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                background: '#f8fafc',
                border: '1.5px solid #e2e8f0',
                color: '#334155',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>Next: Read Description</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 2 PANEL: DESCRIPTION ================= */}
      {activeTab === 'description' && (
        <div
          id="panel-description"
          role="tabpanel"
          aria-labelledby="tab-description"
          className="card"
          style={{
            borderRadius: 20,
            padding: 24,
            border: '2px solid #fed7aa',
            background: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            marginBottom: 24,
          }}
        >
          {/* Header with Read Aloud Button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 4px', color: '#c2410c', display: 'flex', alignItems: 'center', gap: 8 }}>
                <BookOpen size={20} />
                Topic Notes & Story
              </h2>
              <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>
                Single scrollable guide covering the fundamental concepts and explanations.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              {speechSupported && (
                <button
                  onClick={toggleSpeech}
                  style={{
                    minHeight: 44,
                    padding: '8px 16px',
                    borderRadius: 12,
                    fontSize: 12,
                    fontWeight: 700,
                    background: isSpeaking ? '#fef3c7' : '#ffffff',
                    border: isSpeaking ? '1.5px solid #f59e0b' : '1.5px solid #e2e8f0',
                    color: isSpeaking ? '#b45309' : '#374151',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                  title="Read notes aloud"
                >
                  {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  <span>{isSpeaking ? 'Stop Reading' : 'Read to Me'}</span>
                </button>
              )}

              <button
                onClick={handleReadNotes}
                style={{
                  minHeight: 44,
                  padding: '8px 16px',
                  borderRadius: 12,
                  fontSize: 12,
                  fontWeight: 700,
                  background: notesRead ? '#dcfce7' : '#ffffff',
                  border: notesRead ? '1.5px solid #86efac' : '1.5px solid #fed7aa',
                  color: notesRead ? '#166534' : '#c2410c',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Sun size={16} color="#d97706" />
                <span>{notesRead ? 'Read It! Sunlight Given ☀️' : 'Mark as Read ☀️'}</span>
              </button>
            </div>
          </div>

          {/* Clean Single Scrollable Notes Container (No Pagination) */}
          {notes ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Overview Callout */}
              <div
                style={{
                  background: '#fff7ed',
                  padding: 16,
                  borderRadius: 14,
                  border: '1.5px solid #ffedd5',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: '#9a3412', marginBottom: 4 }}>
                  🌟 Overview
                </div>
                {notes.overview.map((para, idx) => (
                  <p key={idx} style={{ margin: '4px 0', fontSize: 14, color: '#431407', lineHeight: 1.6 }}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Concepts Section */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <h3 style={{ fontSize: 15, fontWeight: 800, color: '#1e293b', margin: 0 }}>
                  Key Concepts
                </h3>
                {notes.concepts.map((c, i) => (
                  <div
                    key={i}
                    style={{
                      border: '1px solid #fed7aa',
                      padding: 16,
                      borderRadius: 14,
                      background: '#ffffff',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#9a3412', marginBottom: 6 }}>
                      {i + 1}. {c.concept}
                    </div>
                    <p style={{ fontSize: 13, color: '#374151', margin: 0, lineHeight: 1.6 }}>
                      {c.explanation}
                    </p>
                    {c.example && (
                      <div style={{ marginTop: 10, fontSize: 12, color: '#15803d', background: '#f0fdf4', padding: '6px 12px', borderRadius: 8 }}>
                        💡 <strong>Example:</strong> {c.example}
                      </div>
                    )}
                    {c.rememberThis && (
                      <div style={{ marginTop: 6, fontSize: 12, fontWeight: 600, color: '#b45309', background: '#fffbeb', padding: '6px 12px', borderRadius: 8 }}>
                        ⭐ <strong>Remember:</strong> {c.rememberThis}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.6 }}>
              {mod.description.en}
            </p>
          )}

          {/* Teach-Back Buddy Integration inside Notes */}
          <div
            style={{
              background: '#f8fafc',
              border: '1.5px solid #e2e8f0',
              borderRadius: 16,
              padding: 18,
              marginTop: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 24 }}>{course.buddy.avatarSvg}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#0f172a' }}>
                  {course.buddy.name.en}: Teach-Back Challenge
                </div>
                <div style={{ fontSize: 12, color: '#64748b' }}>
                  Summarize this topic in your own words. Teaching reinforces long-term memory!
                </div>
              </div>
            </div>

            <textarea
              value={teachBackText}
              onChange={(e) => setTeachBackText(e.target.value)}
              placeholder="In this lesson, I discovered that..."
              rows={3}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 12,
                border: '1px solid #cbd5e1',
                fontSize: 13,
                fontFamily: 'inherit',
                outline: 'none',
                resize: 'vertical',
                marginBottom: 10,
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleToggleSpeechRecognition}
                style={{
                  minHeight: 44,
                  padding: '8px 14px',
                  borderRadius: 10,
                  border: isListeningTeachBack ? '2px solid #ef4444' : '1px solid #cbd5e1',
                  background: isListeningTeachBack ? '#fee2e2' : '#ffffff',
                  color: isListeningTeachBack ? '#b91c1c' : '#475569',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>{isListeningTeachBack ? '🔴' : '🎙️'}</span>
                <span>{isListeningTeachBack ? 'Listening...' : 'Speak It'}</span>
              </button>

              <button
                onClick={handleTeachBackSubmit}
                disabled={isEvaluatingTeachBack || teachBackText.trim().length < 8}
                style={{
                  minHeight: 44,
                  padding: '8px 18px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  background: course.color,
                  color: '#ffffff',
                  border: 'none',
                  cursor: teachBackText.trim().length >= 8 ? 'pointer' : 'not-allowed',
                  opacity: teachBackText.trim().length >= 8 ? 1 : 0.6,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Send size={14} />
                <span>{isEvaluatingTeachBack ? 'Checking...' : 'Share with Buddy'}</span>
              </button>
            </div>

            {teachBackResult && (
              <div style={{ marginTop: 12, background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, padding: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                  {[...Array(teachBackResult.stars)].map((_, i) => (
                    <Star key={i} size={15} fill="#eab308" color="#eab308" />
                  ))}
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#166534', marginLeft: 4 }}>
                    Super Explainer!
                  </span>
                </div>
                <div style={{ fontSize: 13, color: '#166534', lineHeight: 1.5 }}>
                  👏 {teachBackResult.goodPoint}
                </div>
                <div style={{ fontSize: 12, color: '#4b5563', marginTop: 4 }}>
                  💭 {teachBackResult.gentleQuestion}
                </div>
              </div>
            )}
          </div>

          {/* Navigation to Next Tab */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button
              onClick={() => setActiveTab('game')}
              style={{
                minHeight: 44,
                padding: '10px 20px',
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                background: '#16a34a',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>Next: Play Module Game</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 3 PANEL: GAME ================= */}
      {activeTab === 'game' && (
        <div
          id="panel-game"
          role="tabpanel"
          aria-labelledby="tab-game"
          style={{ marginBottom: 24 }}
        >
          <GameShell
            gameData={gameData}
            lang="en"
            onGameComplete={() => {
              setGamePlayed(true);
              recordGamePlayed(mod.id);
            }}
          />
        </div>
      )}

      {/* ================= TAB 4 PANEL: EXAM / QUIZ ================= */}
      {activeTab === 'quiz' && (
        <div
          id="panel-quiz"
          role="tabpanel"
          aria-labelledby="tab-quiz"
          className="card"
          style={{
            borderRadius: 20,
            padding: 32,
            border: '2px solid #ddd6fe',
            background: 'linear-gradient(180deg, #ffffff 0%, #faf5ff 100%)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 44 }}>🌸</span>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0, color: '#4c1d95' }}>
            Ready for the Bloom Quiz?
          </h2>
          <p style={{ margin: 0, fontSize: 14, color: '#6b21a8', maxWidth: 480, lineHeight: 1.6 }}>
            Answer 10 friendly questions. The pass mark is <strong>{PASS_MARK}%</strong> ({PASSING_MARKS} out of 10 correct answers).
            Score {PASS_MARK}% or higher to make your garden plant fully bloom!
          </p>

          <div
            style={{
              background: '#ffffff',
              border: '1.5px solid #e9d5ff',
              borderRadius: 14,
              padding: '12px 24px',
              display: 'inline-flex',
              gap: 20,
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: '#7e22ce', fontWeight: 600 }}>Questions</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#581c87' }}>10 MCQs</div>
            </div>
            <div style={{ width: 1, height: 28, background: '#e9d5ff' }} />
            <div>
              <div style={{ fontSize: 11, color: '#7e22ce', fontWeight: 600 }}>Passing Mark</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#16a34a' }}>
                {/* 10 questions at 75% = 7.5, rounded up to 8/10 needed */}
                {PASS_MARK}% ({PASSING_MARKS}/10)
              </div>
            </div>
            <div style={{ width: 1, height: 28, background: '#e9d5ff' }} />
            <div>
              <div style={{ fontSize: 11, color: '#7e22ce', fontWeight: 600 }}>Plant Status</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: isPassed ? '#16a34a' : '#ea580c' }}>
                {isPassed ? 'Bloomed! 🌸' : 'Sprout 🌱'}
              </div>
            </div>
          </div>

          <Link
            id="start-quiz-btn"
            href={`/quiz/${mod.id}`}
            style={{
              minHeight: 48,
              padding: '14px 36px',
              borderRadius: 16,
              fontSize: 16,
              fontWeight: 800,
              background: '#16a34a',
              color: '#ffffff',
              textDecoration: 'none',
              boxShadow: '0 6px 20px rgba(22, 163, 74, 0.25)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              cursor: 'pointer',
              marginTop: 8,
            }}
          >
            <Sparkles size={18} fill="#fff" />
            <span>Start Module Quiz</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      )}
    </Shell>
  );
}
