'use client';

import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import type { Lang } from '@/lib/curriculum';
import type { GameData } from '@/lib/games/types';
import { useGameTime } from '@/lib/useGameTime';
import { soundEffects } from '@/lib/games/sound';

// 10 Subject-Specific 3D Interactive Games
import { ProjectileTrajectory3D } from './3d/ProjectileTrajectory3D';
import { NumberEscape3D } from './3d/NumberEscape3D';
import { HumanBodyExplorer3D } from './3d/HumanBodyExplorer3D';
import { SpaceMission3D } from './3d/SpaceMission3D';
import { WordDetective3D } from './3d/WordDetective3D';
import { StoryAdventure3D } from './3d/StoryAdventure3D';
import { CivilizationBuilder3D } from './3d/CivilizationBuilder3D';
import { WorldExplorer3D } from './3d/WorldExplorer3D';
import { CodingRobot3D } from './3d/CodingRobot3D';
import { CircuitMaster3D } from './3d/CircuitMaster3D';

import {
  Clock,
  Award,
  Sparkles,
  Volume2,
  VolumeX,
  RotateCcw,
  Play,
  Pause,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Eye,
  Lock,
  ChevronRight,
  Zap,
} from 'lucide-react';

interface GameShellProps {
  gameData: GameData;
  lang?: Lang;
  onGameComplete?: () => void;
  initialMode?: 'learning' | 'challenge';
}

export function GameShell({
  gameData,
  lang = 'en',
  onGameComplete,
  initialMode = 'challenge',
}: GameShellProps) {
  // Game Mode: 'learning' (untimed, exploration) vs 'challenge' (countdown timer, high-score)
  const [mode, setMode] = useState<'learning' | 'challenge'>(initialMode);

  // Difficulty & Stage (1, 2, 3)
  const [stageIndex, setStageIndex] = useState(0); // 0 = Easy, 1 = Medium, 2 = Hard
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');

  // Performance tracking
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [incorrectAnswers, setIncorrectAnswers] = useState(0);
  const [stars, setStars] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  // AI Learning Companion Hint State
  const [showAiCompanion, setShowAiCompanion] = useState(false);
  const [aiSpeechSpeaking, setAiSpeechSpeaking] = useState(false);

  // Challenge Countdown Timer (Configurable: default 180s)
  const defaultTime = gameData.defaultTimerSeconds || 180;
  const [timeLeft, setTimeLeft] = useState(defaultTime);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 20-minute daily eye break / screen-time protection (preserved)
  const {
    secondsUsed,
    minutesLeft,
    isEyeBreak,
    eyeBreakCountdown,
    dismissEyeBreak,
    isLocked,
    unlockWithParentPin,
    recordActivity,
  } = useGameTime({ enabled: !completed });

  // Parent PIN state
  const [showPinInput, setShowPinInput] = useState(false);
  const [pinValue, setPinValue] = useState('');
  const [pinError, setPinError] = useState(false);
  const [pinSuccess, setPinSuccess] = useState(false);

  // Level data for current stage
  const currentLevel = gameData.levels[stageIndex] || gameData.levels[0];
  const levelData = currentLevel.data || {};

  // Accuracy calculation
  const totalAttempts = correctAnswers + incorrectAnswers;
  const accuracyPercentage =
    totalAttempts > 0 ? Math.round((correctAnswers / totalAttempts) * 100) : 100;

  // Countdown Timer Hook
  useEffect(() => {
    if (mode === 'learning' || completed || isPaused || isEyeBreak || isLocked) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [mode, completed, isPaused, isEyeBreak, isLocked]);

  const handleTimeOut = () => {
    soundEffects.playIncorrect();
    setIsPaused(true);
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEffects.setEnabled(next);
  };

  const handleStageSuccess = () => {
    recordActivity();
    soundEffects.playCorrect();

    const speedBonus = mode === 'challenge' ? Math.max(10, Math.floor(timeLeft / 2)) : 20;
    const newScore = score + 100 + speedBonus;
    setScore(newScore);
    setCorrectAnswers((prev) => prev + 1);

    if (stageIndex + 1 < gameData.levels.length) {
      // Advance to next 3D stage
      setStars((prev) => Math.min(3, prev + 1));
      setStageIndex((prev) => prev + 1);
    } else {
      // Game Complete Celebration!
      setStars(3);
      setCompleted(true);
      soundEffects.playVictoryFanfare();

      // Trigger celebratory confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}

      // Record performance to database
      recordAttemptToBackend(newScore, correctAnswers + 1, incorrectAnswers, true, 3);

      if (onGameComplete) {
        onGameComplete();
      }
    }
  };

  const handleMistake = () => {
    recordActivity();
    setIncorrectAnswers((prev) => prev + 1);
  };

  const recordAttemptToBackend = async (
    finalScore: number,
    correct: number,
    incorrect: number,
    isComplete: boolean,
    finalStars: number
  ) => {
    const total = correct + incorrect;
    const finalAccuracy = total > 0 ? Math.round((correct / total) * 100) : 100;
    const timeSpent = defaultTime - timeLeft;

    // 1. Soft evidence signal to BKT mastery engine
    try {
      fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moduleId: gameData.moduleId,
          gameScore: Math.min(100, finalAccuracy),
          evidenceWeight: 0.35,
        }),
      }).catch(() => {});
    } catch {}

    // 2. Persist 3D Game Attempt to database
    try {
      fetch('/api/games/record-attempt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gameId: gameData.gameType,
          moduleId: gameData.moduleId,
          mode,
          difficulty,
          stageReached: stageIndex + 1,
          maxStages: gameData.levels.length,
          score: finalScore,
          correctAnswers: correct,
          incorrectAnswers: incorrect,
          accuracyPercentage: finalAccuracy,
          timeSpentSeconds: timeSpent,
          completed: isComplete,
          starsEarned: finalStars,
        }),
      }).catch(() => {});
    } catch {}
  };

  const handleRestart = () => {
    recordActivity();
    setStageIndex(0);
    setScore(0);
    setCorrectAnswers(0);
    setIncorrectAnswers(0);
    setTimeLeft(defaultTime);
    setCompleted(false);
    setIsPaused(false);
    setShowAiCompanion(false);
  };

  // AI Learning Companion Spoken Audio
  const speakAiHint = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.onstart = () => setAiSpeechSpeaking(true);
    utterance.onend = () => setAiSpeechSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleParentPinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(false);
    const ok = await unlockWithParentPin(pinValue);
    if (ok) {
      setPinSuccess(true);
      setTimeout(() => {
        setPinSuccess(false);
        setShowPinInput(false);
        setPinValue('');
      }, 1200);
    } else {
      setPinError(true);
    }
  };

  // Format timer string MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Render the matching 3D Educational Game Engine
  const render3DGameEngine = () => {
    const props = {
      levelData,
      onSuccess: handleStageSuccess,
      onMistake: handleMistake,
    };

    switch (gameData.gameType) {
      case 'projectile':
      case 'projectile-trajectory':
        return <ProjectileTrajectory3D {...props} />;

      case 'number-escape':
        return <NumberEscape3D {...props} />;

      case 'body-explorer':
      case 'human-body-explorer':
        return <HumanBodyExplorer3D {...props} />;

      case 'space-mission':
        return <SpaceMission3D {...props} />;

      case 'word-detective':
        return <WordDetective3D {...props} />;

      case 'story-adventure':
        return <StoryAdventure3D {...props} />;

      case 'civilization-builder':
        return <CivilizationBuilder3D {...props} />;

      case 'world-explorer':
        return <WorldExplorer3D {...props} />;

      case 'coding-robot':
        return <CodingRobot3D {...props} />;

      case 'circuit-master':
        return <CircuitMaster3D {...props} />;

      default:
        // Default fallback to 3D Projectile Trajectory
        return <ProjectileTrajectory3D {...props} />;
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 24,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
        boxShadow: '0 16px 40px -10px rgba(0, 0, 0, 0.4)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* 1. TOP GAME HUD BAR */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 20px',
          background: 'rgba(15, 23, 42, 0.95)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          color: '#ffffff',
          gap: 12,
        }}
      >
        {/* Left: Mode Pill & Stage Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              display: 'flex',
              background: '#1e293b',
              borderRadius: 12,
              padding: 3,
              border: '1px solid #334155',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setMode('challenge');
                soundEffects.playClick();
              }}
              style={{
                padding: '4px 12px',
                borderRadius: 9,
                fontSize: 11,
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                background: mode === 'challenge' ? '#f59e0b' : 'transparent',
                color: mode === 'challenge' ? '#0f172a' : '#94a3b8',
                transition: 'all 0.15s ease',
              }}
            >
              ⏱️ Challenge Mode
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('learning');
                soundEffects.playClick();
              }}
              style={{
                padding: '4px 12px',
                borderRadius: 9,
                fontSize: 11,
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                background: mode === 'learning' ? '#22c55e' : 'transparent',
                color: mode === 'learning' ? '#0f172a' : '#94a3b8',
                transition: 'all 0.15s ease',
              }}
            >
              🌱 Learning Mode
            </button>
          </div>

          <span
            style={{
              padding: '4px 10px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 800,
              background: '#334155',
              color: '#38bdf8',
            }}
          >
            Stage {stageIndex + 1} of {gameData.levels.length}
          </span>
        </div>

        {/* Center: Live Timer & Live Score */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {mode === 'challenge' ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 12px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 800,
                background: timeLeft <= 20 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(56, 189, 248, 0.15)',
                color: timeLeft <= 20 ? '#ef4444' : '#38bdf8',
                border: timeLeft <= 20 ? '1px solid #ef4444' : '1px solid #0284c7',
                animation: timeLeft <= 15 ? 'pulse 1s infinite' : 'none',
              }}
            >
              <Clock size={15} />
              <span>{formatTime(timeLeft)}</span>
            </div>
          ) : (
            <div
              style={{
                padding: '5px 12px',
                borderRadius: 10,
                fontSize: 12,
                fontWeight: 700,
                background: 'rgba(34, 197, 94, 0.15)',
                color: '#4ade80',
                border: '1px solid #16a34a',
              }}
            >
              ✨ Untimed Exploration
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 12px',
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 800,
              background: 'rgba(245, 158, 11, 0.15)',
              color: '#fbbf24',
              border: '1px solid #d97706',
            }}
          >
            <Award size={15} />
            <span>{score} PTS</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              color: '#94a3b8',
            }}
          >
            <span>Accuracy:</span>
            <span style={{ color: accuracyPercentage >= 75 ? '#4ade80' : '#f87171', fontWeight: 800 }}>
              {accuracyPercentage}%
            </span>
          </div>
        </div>

        {/* Right: Audio, AI Companion, Pause, Restart */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={() => {
              setShowAiCompanion(!showAiCompanion);
              soundEffects.playClick();
              if (!showAiCompanion && gameData.hint?.en) {
                speakAiHint(gameData.hint.en);
              }
            }}
            title="Ask AI Companion"
            style={{
              padding: '6px 12px',
              borderRadius: 10,
              border: '1px solid #a855f7',
              background: showAiCompanion ? '#7e22ce' : '#3b0764',
              color: '#e9d5ff',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Sparkles size={14} /> AI Companion
          </button>

          <button
            type="button"
            onClick={toggleSound}
            title={soundOn ? 'Mute Sounds' : 'Enable Sounds'}
            style={hudIconBtn}
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPaused(!isPaused);
              soundEffects.playClick();
            }}
            title={isPaused ? 'Resume Game' : 'Pause Game'}
            style={hudIconBtn}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            title="Restart Game"
            style={hudIconBtn}
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {/* 2. MAIN 3D GAME CANVAS CONTAINER */}
      <div style={{ position: 'relative', width: '100%', minHeight: 520, background: '#020617' }}>
        {render3DGameEngine()}

        {/* AI Learning Companion Speech Bubble */}
        {showAiCompanion && (
          <div
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              width: 320,
              maxWidth: '90%',
              background: 'rgba(30, 27, 75, 0.95)',
              backdropFilter: 'blur(16px)',
              border: '2px solid #a855f7',
              borderRadius: 18,
              padding: '16px 20px',
              color: '#ffffff',
              boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
              zIndex: 30,
              animation: 'fadeIn 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 13, color: '#d8b4fe' }}>
                <span>🤖</span> AI Learning Companion
              </div>
              <button
                type="button"
                onClick={() => setShowAiCompanion(false)}
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: 16 }}
              >
                ✕
              </button>
            </div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: '#f3e8ff' }}>
              {currentLevel.hint?.en || gameData.hint?.en || 'Carefully observe the clues and test your ideas!'}
            </p>
            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => speakAiHint(currentLevel.hint?.en || gameData.hint?.en || '')}
                style={{
                  padding: '4px 10px',
                  borderRadius: 8,
                  fontSize: 11,
                  fontWeight: 700,
                  background: '#6b21a8',
                  color: '#ffffff',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <Volume2 size={12} /> {aiSpeechSpeaking ? 'Speaking...' : 'Listen to Hint'}
              </button>
            </div>
          </div>
        )}

        {/* Pause Modal Overlay */}
        {isPaused && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 40,
              color: '#ffffff',
              gap: 16,
            }}
          >
            <span style={{ fontSize: 44 }}>⏸️</span>
            <h3 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Game Paused</h3>
            <p style={{ color: '#94a3b8', fontSize: 14, margin: 0 }}>Take a deep breath! Click resume when ready.</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <button
                type="button"
                onClick={() => setIsPaused(false)}
                style={{
                  padding: '12px 24px',
                  borderRadius: 12,
                  background: '#22c55e',
                  color: '#0f172a',
                  fontWeight: 800,
                  fontSize: 14,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Play size={16} /> Resume
              </button>
              <button
                type="button"
                onClick={handleRestart}
                style={{
                  padding: '12px 20px',
                  borderRadius: 12,
                  background: '#334155',
                  color: '#f1f5f9',
                  fontWeight: 700,
                  fontSize: 14,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <RotateCcw size={16} /> Restart
              </button>
            </div>
          </div>
        )}

        {/* Game Completed Celebration Modal */}
        {completed && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.92)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 50,
              color: '#ffffff',
              padding: 24,
              textAlign: 'center',
              gap: 16,
              animation: 'fadeIn 0.3s ease-out',
            }}
          >
            <span style={{ fontSize: 54 }}>🏆</span>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fbbf24', margin: 0 }}>
              Mission Accomplished!
            </h2>
            <p style={{ margin: 0, fontSize: 15, color: '#e2e8f0', maxWidth: 460 }}>
              Fantastic job mastering all 3 stages of <strong>{gameData.title.en}</strong>!
            </p>

            {/* Performance Stats Cards */}
            <div style={{ display: 'flex', gap: 16, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              <div style={statCard}>
                <div style={statLabel}>Final Score</div>
                <div style={{ ...statVal, color: '#fbbf24' }}>{score}</div>
              </div>
              <div style={statCard}>
                <div style={statLabel}>Accuracy</div>
                <div style={{ ...statVal, color: '#4ade80' }}>{accuracyPercentage}%</div>
              </div>
              <div style={statCard}>
                <div style={statLabel}>Stages Mastered</div>
                <div style={{ ...statVal, color: '#38bdf8' }}>3 / 3</div>
              </div>
            </div>

            {/* Stars rating */}
            <div style={{ display: 'flex', gap: 8, fontSize: 32, margin: '8px 0' }}>
              <span>⭐</span>
              <span>⭐</span>
              <span>⭐</span>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <button
                type="button"
                onClick={handleRestart}
                style={{
                  padding: '12px 24px',
                  borderRadius: 12,
                  background: '#334155',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: 14,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <RotateCcw size={16} /> Play Again
              </button>
            </div>
          </div>
        )}

        {/* 20-minute daily eye-break banner */}
        {isEyeBreak && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(30, 58, 138, 0.95)',
              zIndex: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              padding: 24,
              textAlign: 'center',
              gap: 16,
            }}
          >
            <Eye size={48} color="#60a5fa" />
            <h3 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Eye Rest Time! (20-20-20 Rule)</h3>
            <p style={{ maxWidth: 440, fontSize: 14, color: '#bfdbfe', margin: 0 }}>
              Look at something 20 feet away for 20 seconds to give your eyes a gentle rest.
            </p>
            <div style={{ fontSize: 32, fontWeight: 900, color: '#facc15' }}>{eyeBreakCountdown}s</div>
            {eyeBreakCountdown <= 0 && (
              <button
                type="button"
                onClick={dismissEyeBreak}
                style={{
                  padding: '10px 24px',
                  borderRadius: 12,
                  background: '#22c55e',
                  color: '#0f172a',
                  fontWeight: 800,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Continue Playing
              </button>
            )}
          </div>
        )}

        {/* Daily screen time locked overlay */}
        {isLocked && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.98)',
              zIndex: 70,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              padding: 24,
              textAlign: 'center',
              gap: 16,
            }}
          >
            <Lock size={44} color="#f59e0b" />
            <h3 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Daily Game Time Complete (20 min)</h3>
            <p style={{ maxWidth: 460, fontSize: 14, color: '#94a3b8', margin: 0 }}>
              You have played your healthy daily limit of 20 minutes today. Great work!
            </p>
            {!showPinInput ? (
              <button
                type="button"
                onClick={() => setShowPinInput(true)}
                style={{
                  padding: '10px 20px',
                  borderRadius: 10,
                  background: '#334155',
                  color: '#ffffff',
                  fontSize: 13,
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Parent Unlock PIN
              </button>
            ) : (
              <form onSubmit={handleParentPinSubmit} style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <input
                  type="password"
                  placeholder="Enter 4-digit PIN"
                  value={pinValue}
                  onChange={(e) => setPinValue(e.target.value)}
                  maxLength={6}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 10,
                    border: '1px solid #475569',
                    background: '#1e293b',
                    color: '#ffffff',
                    fontSize: 14,
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: '10px 18px',
                    borderRadius: 10,
                    background: '#22c55e',
                    color: '#0f172a',
                    fontWeight: 800,
                    fontSize: 13,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Unlock
                </button>
              </form>
            )}
            {pinError && <div style={{ color: '#f87171', fontSize: 12 }}>Incorrect parent PIN</div>}
            {pinSuccess && <div style={{ color: '#4ade80', fontSize: 12 }}>Unlocked successfully!</div>}
          </div>
        )}
      </div>
    </div>
  );
}

const hudIconBtn: React.CSSProperties = {
  width: 36,
  height: 36,
  borderRadius: 10,
  border: '1px solid #334155',
  background: '#1e293b',
  color: '#e2e8f0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'background 0.15s ease',
};

const statCard: React.CSSProperties = {
  background: '#1e293b',
  border: '1px solid #334155',
  borderRadius: 14,
  padding: '12px 20px',
  minWidth: 110,
};

const statLabel: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  color: '#94a3b8',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  marginBottom: 4,
};

const statVal: React.CSSProperties = {
  fontSize: 22,
  fontWeight: 900,
};
