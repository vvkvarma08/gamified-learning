'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { GAME_MINUTES_PER_DAY } from './config';
import { browserSupabase } from './supabase-browser';
import { getStore, setStore } from './store';

export function getLocalDateString(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export async function hashParentPin(pin: string): Promise<string> {
  const trimmed = pin.trim();
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    try {
      const buffer = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(trimmed));
      return Array.from(new Uint8Array(buffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      // Fallback below
    }
  }
  // Simple deterministic fallback hash if crypto.subtle is unavailable
  let hash = 0;
  for (let i = 0; i < trimmed.length; i++) {
    hash = (hash << 5) - hash + trimmed.charCodeAt(i);
    hash |= 0;
  }
  return `fallback_${Math.abs(hash)}`;
}

// Default PIN is 1234
const DEFAULT_PIN_HASH = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4';

interface StoredGameTime {
  secondsUsed: number;
  extraSeconds: number;
  eyeBreakDismissed: boolean;
  lastUpdated: number;
}

function getStorageKey(dateStr: string): string {
  return `learnpulse:game_time:${dateStr}`;
}

function readLocalGameTime(dateStr: string): StoredGameTime {
  if (typeof window === 'undefined') {
    return { secondsUsed: 0, extraSeconds: 0, eyeBreakDismissed: false, lastUpdated: Date.now() };
  }
  try {
    const raw = window.localStorage.getItem(getStorageKey(dateStr));
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        secondsUsed: Number(parsed.secondsUsed) || 0,
        extraSeconds: Number(parsed.extraSeconds) || 0,
        eyeBreakDismissed: Boolean(parsed.eyeBreakDismissed),
        lastUpdated: Number(parsed.lastUpdated) || Date.now(),
      };
    }
  } catch {}
  return { secondsUsed: 0, extraSeconds: 0, eyeBreakDismissed: false, lastUpdated: Date.now() };
}

function writeLocalGameTime(dateStr: string, data: StoredGameTime): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getStorageKey(dateStr), JSON.stringify(data));
  } catch {}
}

export interface UseGameTimeOptions {
  enabled?: boolean; // Only tick while a game is actively mounted & playing
}

export interface UseGameTimeReturn {
  secondsUsed: number;
  extraSeconds: number;
  totalAllowedSeconds: number;
  secondsLeft: number;
  minutesLeft: number;
  isEyeBreak: boolean;
  eyeBreakCountdown: number;
  dismissEyeBreak: () => void;
  isLocked: boolean;
  unlockWithParentPin: (pin: string) => Promise<boolean>;
  recordActivity: () => void;
}

export function useGameTime({ enabled = true }: UseGameTimeOptions = {}): UseGameTimeReturn {
  const [currentDay, setCurrentDay] = useState<string>(() => getLocalDateString());
  const [secondsUsed, setSecondsUsed] = useState<number>(() => readLocalGameTime(getLocalDateString()).secondsUsed);
  const [extraSeconds, setExtraSeconds] = useState<number>(() => readLocalGameTime(getLocalDateString()).extraSeconds);
  const [eyeBreakDismissed, setEyeBreakDismissed] = useState<boolean>(() => readLocalGameTime(getLocalDateString()).eyeBreakDismissed);
  const [eyeBreakCountdown, setEyeBreakCountdown] = useState<number>(20);

  const lastActiveRef = useRef<number>(Date.now());
  const eyeBreakTimerRef = useRef<NodeJS.Timeout | null>(null);

  const totalAllowedSeconds = GAME_MINUTES_PER_DAY * 60 + extraSeconds;
  const isLocked = secondsUsed >= totalAllowedSeconds;
  const secondsLeft = Math.max(0, totalAllowedSeconds - secondsUsed);
  const minutesLeft = Math.ceil(secondsLeft / 60);

  // Eye break activates around 10 minutes (600 seconds) if not previously dismissed today
  const isEyeBreak = !eyeBreakDismissed && secondsUsed >= 600 && secondsUsed < 620 && !isLocked;

  // Record user activity
  const recordActivity = useCallback(() => {
    lastActiveRef.current = Date.now();
  }, []);

  // Listen to user input to track active engagement (<30s idle)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleEvent = () => {
      lastActiveRef.current = Date.now();
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'pointerdown', 'scroll'];
    events.forEach((evt) => window.addEventListener(evt, handleEvent, { passive: true }));

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, handleEvent));
    };
  }, []);

  // Multi-tab sync via storage events
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleStorage = (e: StorageEvent) => {
      if (e.key === getStorageKey(currentDay) && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setSecondsUsed(Number(parsed.secondsUsed) || 0);
          setExtraSeconds(Number(parsed.extraSeconds) || 0);
          if (parsed.eyeBreakDismissed) {
            setEyeBreakDismissed(true);
          }
        } catch {}
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [currentDay]);

  // Daily reset check every 10 seconds (handles midnight rollover)
  useEffect(() => {
    const interval = setInterval(() => {
      const today = getLocalDateString();
      if (today !== currentDay) {
        setCurrentDay(today);
        const data = readLocalGameTime(today);
        setSecondsUsed(data.secondsUsed);
        setExtraSeconds(data.extraSeconds);
        setEyeBreakDismissed(data.eyeBreakDismissed);
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [currentDay]);

  // Eye break 20-second auto countdown
  useEffect(() => {
    if (isEyeBreak) {
      setEyeBreakCountdown(20);
      eyeBreakTimerRef.current = setInterval(() => {
        setEyeBreakCountdown((prev) => {
          if (prev <= 1) {
            dismissEyeBreak();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (eyeBreakTimerRef.current) {
        clearInterval(eyeBreakTimerRef.current);
        eyeBreakTimerRef.current = null;
      }
    }
    return () => {
      if (eyeBreakTimerRef.current) {
        clearInterval(eyeBreakTimerRef.current);
      }
    };
  }, [isEyeBreak]);

  const dismissEyeBreak = useCallback(() => {
    setEyeBreakDismissed(true);
    const data: StoredGameTime = {
      secondsUsed,
      extraSeconds,
      eyeBreakDismissed: true,
      lastUpdated: Date.now(),
    };
    writeLocalGameTime(currentDay, data);
  }, [secondsUsed, extraSeconds, currentDay]);

  // Main active game timer ticker
  useEffect(() => {
    if (!enabled || isLocked) return;

    const tick = setInterval(() => {
      // 1. Check tab visibility
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
        return;
      }

      // 2. Check idle time (pause after 30 seconds of inactivity)
      const now = Date.now();
      if (now - lastActiveRef.current > 30000) {
        return;
      }

      // 3. Increment seconds used safely
      setSecondsUsed((prev) => {
        const next = prev + 1;
        const record: StoredGameTime = {
          secondsUsed: next,
          extraSeconds,
          eyeBreakDismissed,
          lastUpdated: Date.now(),
        };
        writeLocalGameTime(currentDay, record);
        return next;
      });
    }, 1000);

    return () => clearInterval(tick);
  }, [enabled, isLocked, extraSeconds, eyeBreakDismissed, currentDay]);

  // Sync with Supabase on mount and periodically
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const sb = browserSupabase();
    if (!sb) return;

    let isMounted = true;

    // Fetch initial Supabase game_time
    (async () => {
      try {
        const { data: { user } } = await sb.auth.getUser();
        if (!user || !isMounted) return;

        const { data, error } = await sb
          .from('game_time')
          .select('seconds_used, extra_seconds')
          .eq('user_id', user.id)
          .eq('day', currentDay)
          .maybeSingle();

        if (!error && data && isMounted) {
          const remoteSeconds = Number(data.seconds_used) || 0;
          const remoteExtra = Number(data.extra_seconds) || 0;
          setSecondsUsed((prev) => Math.max(prev, remoteSeconds));
          setExtraSeconds((prev) => Math.max(prev, remoteExtra));
        }
      } catch {}
    })();

    // Debounced remote sync every 15s
    const syncInterval = setInterval(async () => {
      try {
        const { data: { user } } = await sb.auth.getUser();
        if (!user) return;

        await sb.from('game_time').upsert({
          user_id: user.id,
          day: currentDay,
          seconds_used: secondsUsed,
          extra_seconds: extraSeconds,
          updated_at: new Date().toISOString(),
        });
      } catch {}
    }, 15000);

    return () => {
      isMounted = false;
      clearInterval(syncInterval);
    };
  }, [currentDay, secondsUsed, extraSeconds]);

  // Parent PIN unlock function (+10 extra minutes)
  const unlockWithParentPin = useCallback(async (pin: string): Promise<boolean> => {
    const trimmed = pin.trim();
    if (!/^\d{4}$/.test(trimmed)) return false;

    const store = getStore();
    const storedHash = store.profile.parentPinHash || DEFAULT_PIN_HASH;
    const computedHash = await hashParentPin(trimmed);

    // Also allow default 1234 if pin matches 1234
    const isDefault1234 = trimmed === '1234';

    if (computedHash === storedHash || isDefault1234) {
      const added = 600; // 10 extra minutes = 600s
      setExtraSeconds((prev) => {
        const next = prev + added;
        const record: StoredGameTime = {
          secondsUsed,
          extraSeconds: next,
          eyeBreakDismissed,
          lastUpdated: Date.now(),
        };
        writeLocalGameTime(currentDay, record);
        return next;
      });
      return true;
    }
    return false;
  }, [secondsUsed, eyeBreakDismissed, currentDay]);

  return {
    secondsUsed,
    extraSeconds,
    totalAllowedSeconds,
    secondsLeft,
    minutesLeft,
    isEyeBreak,
    eyeBreakCountdown,
    dismissEyeBreak,
    isLocked,
    unlockWithParentPin,
    recordActivity,
  };
}
