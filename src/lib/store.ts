'use client';

import { useSyncExternalStore } from 'react';
import { PASS_MARK, STORAGE_KEY_V2, STORAGE_KEY_V3 } from './config';
import { courses, type Lang } from './curriculum';
import { browserSupabase } from './supabase-browser';

export interface MLSnapshot {
  at: string;
  passProbability: number;
  archetype: string;
  weakestConcepts: string[];
  bktConcepts: any;
  retentionForecast: any;
  predictedScore: number;
  recommendedNextAction: string;
  source: string;
}

export type { Lang };
export type Grade = 5 | 6 | 7;

export interface UserProfile {
  name: string;
  grade: Grade;
  language: Lang;
  goal?: string;
  pace?: string;
  email?: string;
  parentEmail?: string;
  classCode?: string;
  userId?: string;
  parentPinHash?: string;
}

export interface McqQuestionResult {
  questionId: string;
  concept: string;
  difficulty: 'Easy' | 'Intermediate' | 'Difficult';
  userAnswer: number;
  correctAnswer: number;
  correct: boolean;
  earned: number; // 1 or 0
  timeSeconds?: number;
  whyWrongText?: string;
  questionText?: string;
}

export interface CodingQuestionResult {
  questionId: string;
  concept: string;
  difficulty: 'Easy' | 'Intermediate' | 'Difficult';
  testsPassed: number;
  totalTests: number;
  earned: number; // partial credit 0 to 3
  timeSeconds?: number;
  code?: string;
}

export interface ScoreBreakdownCategory {
  given: number;
  answered: number;
  correct: number;
  points: number;
  maxPoints: number;
  percentage: number;
}

export interface ScoreBreakdown {
  mcqEasy: ScoreBreakdownCategory;
  mcqIntermediate: ScoreBreakdownCategory;
  mcqDifficult: ScoreBreakdownCategory;
  codingEasy: ScoreBreakdownCategory;
  codingIntermediate: ScoreBreakdownCategory;
  codingDifficult: ScoreBreakdownCategory;
  total: {
    given: number;
    answered: number;
    correct: number;
    points: number;
    maxPoints: number;
    percentage: number;
  };
}

export interface MistakeFingerprint {
  conceptualGap: number;
  syntaxSlip: number;
  logicEdgeCase: number;
  timePressure: number;
  randomGuessing: number;
}

export interface QuizAttempt {
  id: string;
  moduleId: string;
  variant: string; // 'A' | 'B' | string
  answers: Record<string, number>;
  codingCodes?: Record<string, string>;
  mcqResults: McqQuestionResult[];
  codingResults?: CodingQuestionResult[];
  timePerQuestion: number[];
  score: number; // percentage 0 to 100
  totalPoints: number; // points earned
  maxPoints?: number;
  legacy?: boolean;
  passed: boolean;
  date: string;
  breakdown: ScoreBreakdown;
  conceptMastery: { name: string; mastery: number }[];
  weakConcepts: string[];
  mistakeFingerprint: MistakeFingerprint;
  archetype?: string;
}

export interface RoadmapAssignment {
  level: 'Easy' | 'Intermediate' | 'Difficult';
  title: string;
  problem: string;
  hint?: string;
  answer: string;
  done: boolean;
}

export interface RoadmapDay {
  day: number;
  focusConcepts: string[];
  studyTaskMinutes: number;
  studyTaskDescription: string;
  assignments: RoadmapAssignment[];
}

export interface StoredRoadmap {
  id: string;
  moduleId: string;
  createdAt: string;
  weakConcepts?: string[];
  days: RoadmapDay[];
  completed: boolean;
}

export interface ModuleState {
  id: string;
  status: 'locked' | 'available' | 'passed';
  unlocked: boolean;
  attempts: QuizAttempt[];
  bestScore: number;
  lectureWatched: boolean;
  roadmaps: StoredRoadmap[];
  usedVariants: string[];
  checklist?: { day1?: boolean; day2?: boolean; day3?: boolean };
}

export interface StoreState {
  version: 3;
  profile: UserProfile;
  modules: Record<string, ModuleState>;
  mlSnapshots?: Record<string, MLSnapshot>;
  lastActiveModuleId?: string;
  activeRoadmapModuleId?: string;
}

// Initial empty module setup
function createDefaultModules(): Record<string, ModuleState> {
  const map: Record<string, ModuleState> = {};
  for (const course of courses) {
    for (let i = 0; i < course.modules.length; i++) {
      const mod = course.modules[i];
      const isFirst = i === 0;
      map[mod.id] = {
        id: mod.id,
        status: isFirst ? 'available' : 'locked',
        unlocked: isFirst,
        attempts: [],
        bestScore: 0,
        lectureWatched: false,
        roadmaps: [],
        usedVariants: [],
      };
    }
  }
  return map;
}

const DEFAULT_STORE: StoreState = {
  version: 3,
  profile: {
    name: 'Student',
    grade: 6,
    language: 'en',
    goal: 'Grow my garden',
    pace: 'Fun & steady',
  },
  modules: createDefaultModules(),
  mlSnapshots: {},
  lastActiveModuleId: 'maths-6-m1',
};

let memoryStore: StoreState = DEFAULT_STORE;
let isHydrated = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

/**
 * Reads state safely from localStorage with v2->v3 migration
 */
export function getStore(): StoreState {
  if (typeof window === 'undefined') {
    return memoryStore;
  }
  if (!isHydrated) {
    try {
      // 1. Try reading v3
      const rawV3 = window.localStorage.getItem(STORAGE_KEY_V3);
      if (rawV3) {
        const parsed = JSON.parse(rawV3);
        if (parsed && parsed.modules) {
          const mergedModules = { ...createDefaultModules(), ...parsed.modules };
          memoryStore = {
            ...parsed,
            version: 3,
            modules: mergedModules,
            profile: { ...DEFAULT_STORE.profile, ...(parsed.profile || {}) },
            mlSnapshots: parsed.mlSnapshots || {},
          };
        }
      } else {
        // 2. Fall back to v2 and migrate
        const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
        if (rawV2) {
          const parsedV2 = JSON.parse(rawV2);
          if (parsedV2 && parsedV2.modules) {
            const mergedModules = { ...createDefaultModules() };
            for (const [modId, modState] of Object.entries(parsedV2.modules as Record<string, ModuleState>)) {
              if (mergedModules[modId]) {
                const migratedAttempts = (modState.attempts || []).map((att) => ({
                  ...att,
                  totalPoints: Math.min(15, Math.max(0, Math.round(((att.score || 0) / 100) * 15))),
                  maxPoints: 15,
                  legacy: true,
                }));
                mergedModules[modId] = {
                  ...modState,
                  attempts: migratedAttempts,
                };
              }
            }
            memoryStore = {
              version: 3,
              profile: { ...DEFAULT_STORE.profile, ...(parsedV2.profile || {}) },
              modules: mergedModules,
              mlSnapshots: {},
              lastActiveModuleId: parsedV2.lastActiveModuleId || 'python-m1',
              activeRoadmapModuleId: parsedV2.activeRoadmapModuleId,
            };
            window.localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(memoryStore));
          }
        }
      }
    } catch {
      // Keep default
    }
    isHydrated = true;
  }
  return memoryStore;
}

/**
 * Persists state safely to localStorage and optionally mirrors to Supabase in the background
 */
export function setStore(updater: (prev: StoreState) => StoreState): void {
  const current = getStore();
  const next = updater(current);
  memoryStore = next;

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(next));
    } catch {
      // Storage quota or privacy mode error
    }
    notify();

    // Mirror to Supabase in background without blocking UI
    mirrorToSupabase(next).catch(() => {});
  }
}

/**
 * Asynchronously mirrors state to Supabase if configured and user is signed in
 */
async function mirrorToSupabase(state: StoreState): Promise<void> {
  try {
    const sb = browserSupabase();
    if (!sb) return;
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return;

    // Update profile
    await sb.from('profiles').upsert({
      id: user.id,
      full_name: state.profile.name,
      learning_goal: state.profile.goal,
      preferred_pace: state.profile.pace,
      updated_at: new Date().toISOString(),
    });
  } catch {
    // Non-blocking mirror error ignored
  }
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getServerSnapshot(): StoreState {
  return DEFAULT_STORE;
}

/**
 * React hook to subscribe to store changes
 */
export function useStore<T = StoreState>(selector: (state: StoreState) => T = (s) => s as unknown as T): T {
  const store = useSyncExternalStore(subscribe, getStore, getServerSnapshot);
  return selector(store);
}

// ----------------- Store Actions -----------------

export function setLanguage(language: Lang): void {
  setStore((prev) => ({
    ...prev,
    profile: { ...prev.profile, language },
  }));
}

export function setGrade(grade: Grade): void {
  setStore((prev) => ({
    ...prev,
    profile: { ...prev.profile, grade },
  }));
}

export function setProfile(profile: Partial<UserProfile>): void {
  setStore((prev) => ({
    ...prev,
    profile: { ...prev.profile, ...profile },
  }));
}

export function setLastActiveModule(moduleId: string): void {
  setStore((prev) => ({
    ...prev,
    lastActiveModuleId: moduleId,
  }));
}

export function recordLectureWatched(moduleId: string): void {
  setStore((prev) => {
    const currentMod = prev.modules[moduleId] || {
      id: moduleId,
      status: 'available',
      unlocked: true,
      attempts: [],
      bestScore: 0,
      lectureWatched: false,
      roadmaps: [],
      usedVariants: [],
    };
    return {
      ...prev,
      modules: {
        ...prev.modules,
        [moduleId]: {
          ...currentMod,
          lectureWatched: true,
        },
      },
      lastActiveModuleId: moduleId,
    };
  });

  // Sync to Supabase in background if configured
  if (typeof window !== 'undefined') {
    const sb = browserSupabase();
    if (sb) {
      sb.auth.getUser().then(async ({ data: { user } }) => {
        if (!user) return;
        try {
          await sb.from('activity_log').insert({
            user_id: user.id,
            role: 'student',
            event_type: 'video_click',
            module_id: moduleId,
            details: {},
          });
        } catch {}
      }).catch(() => {});
    }
  }
}

/**
 * Records that a module game was played and logs it to Supabase.
 */
export function recordGamePlayed(moduleId: string, score: number = 100): void {
  if (typeof window !== 'undefined') {
    const sb = browserSupabase();
    if (sb) {
      sb.auth.getUser().then(async ({ data: { user } }) => {
        if (!user) return;
        try {
          await sb.from('activity_log').insert({
            user_id: user.id,
            role: 'student',
            event_type: 'game_played',
            module_id: moduleId,
            details: { score },
          });

          await sb.from('learning_sessions').insert({
            user_id: user.id,
            module_id: moduleId,
            activity_type: 'game',
            duration: 180,
          });
        } catch {}
      }).catch(() => {});
    }
  }
}

/**
 * Saves a completed test attempt, recalculates unlocks, and updates module status.
 */
export function recordQuizAttempt(attempt: QuizAttempt): void {
  // Sync to Supabase in background if configured
  if (typeof window !== 'undefined') {
    const sb = browserSupabase();
    if (sb) {
      sb.auth.getUser().then(async ({ data: { user } }) => {
        if (!user) return;
        const passed = attempt.score >= PASS_MARK;
        try {
          await sb.from('activity_log').insert({
            user_id: user.id,
            role: 'student',
            event_type: passed ? 'quiz_passed' : 'quiz_attempt',
            module_id: attempt.moduleId,
            details: { score: attempt.score, totalPoints: attempt.totalPoints, variant: attempt.variant },
          });

          await sb.from('quiz_attempts').insert({
            user_id: user.id,
            score: attempt.totalPoints,
            percentage: attempt.score,
          });

          await sb.from('learning_progress').upsert({
            user_id: user.id,
            status: passed ? 'mastered' : 'in_progress',
            percentage: attempt.score,
            completed_at: passed ? new Date().toISOString() : null,
          });
        } catch {}
      }).catch(() => {});
    }
  }

  setStore((prev) => {
    const moduleId = attempt.moduleId;
    const currentMod = prev.modules[moduleId] || {
      id: moduleId,
      status: 'available',
      unlocked: true,
      attempts: [],
      bestScore: 0,
      lectureWatched: false,
      roadmaps: [],
      usedVariants: [],
    };

    const newAttempts = [...currentMod.attempts, attempt];
    const newBest = Math.max(currentMod.bestScore, attempt.score);
    const passed = newBest >= PASS_MARK;
    const newUsedVariants = currentMod.usedVariants.includes(attempt.variant)
      ? currentMod.usedVariants
      : [...currentMod.usedVariants, attempt.variant];

    const nextModules = {
      ...prev.modules,
      [moduleId]: {
        ...currentMod,
        attempts: newAttempts,
        bestScore: newBest,
        status: (passed ? 'passed' : currentMod.status === 'passed' ? 'passed' : 'available') as 'passed' | 'available',
        usedVariants: newUsedVariants,
      },
    };

    // If passed, unlock next module in this course
    if (attempt.score >= PASS_MARK) {
      // Find course and index
      for (const course of courses) {
        const idx = course.modules.findIndex((m) => m.id === moduleId);
        if (idx !== -1 && idx + 1 < course.modules.length) {
          const nextModId = course.modules[idx + 1].id;
          const targetMod = nextModules[nextModId] || {
            id: nextModId,
            status: 'locked',
            unlocked: false,
            attempts: [],
            bestScore: 0,
            lectureWatched: false,
            roadmaps: [],
            usedVariants: [],
          };
          nextModules[nextModId] = {
            ...targetMod,
            status: targetMod.status === 'passed' ? 'passed' : 'available',
            unlocked: true,
          };
          break;
        }
      }
    }

    return {
      ...prev,
      modules: nextModules,
      lastActiveModuleId: moduleId,
      activeRoadmapModuleId: attempt.score < PASS_MARK ? moduleId : prev.activeRoadmapModuleId,
    };
  });
}

/**
 * Saves a new generated roadmap for a module.
 */
export function saveRoadmap(moduleId: string, roadmap: StoredRoadmap): void {
  setStore((prev) => {
    const currentMod = prev.modules[moduleId];
    if (!currentMod) return prev;
    return {
      ...prev,
      modules: {
        ...prev.modules,
        [moduleId]: {
          ...currentMod,
          roadmaps: [...currentMod.roadmaps, roadmap],
        },
      },
      activeRoadmapModuleId: moduleId,
    };
  });
}

/**
 * Toggles a roadmap assignment completed state.
 */
export function toggleRoadmapAssignment(
  moduleId: string,
  roadmapId: string,
  dayNumber: number,
  assignmentIndex: number,
  done: boolean
): void {
  setStore((prev) => {
    const currentMod = prev.modules[moduleId];
    if (!currentMod) return prev;

    const updatedRoadmaps = currentMod.roadmaps.map((rm) => {
      if (rm.id !== roadmapId) return rm;
      const updatedDays = rm.days.map((day) => {
        if (day.day !== dayNumber) return day;
        const updatedAssignments = day.assignments.map((asg, i) => {
          if (i !== assignmentIndex) return asg;
          return { ...asg, done };
        });
        return { ...day, assignments: updatedAssignments };
      });

      // Check if all assignments across all 3 days are done
      const allDone = updatedDays.every((d) => d.assignments.every((a) => a.done));
      return { ...rm, days: updatedDays, completed: allDone };
    });

    return {
      ...prev,
      modules: {
        ...prev.modules,
        [moduleId]: {
          ...currentMod,
          roadmaps: updatedRoadmaps,
        },
      },
    };
  });
}

/**
 * Updates a module's 3-day roadmap checklist
 */
export function setModuleChecklist(
  moduleId: string,
  checklist: { day1?: boolean; day2?: boolean; day3?: boolean }
): void {
  setStore((prev) => {
    const mod = prev.modules[moduleId];
    if (!mod) return prev;
    return {
      ...prev,
      modules: {
        ...prev.modules,
        [moduleId]: {
          ...mod,
          checklist,
        },
      },
    };
  });
}

/**
 * Reset all learning data back to initial zero-state
 */
export function resetDemoData(): void {
  const fresh: StoreState = {
    version: 3,
    profile: {
      name: 'Student',
      grade: 6,
      language: 'en',
      goal: 'Grow my garden',
      pace: 'Fun & steady',
    },
    modules: createDefaultModules(),
    mlSnapshots: {},
    lastActiveModuleId: 'maths-m1',
  };
  setStore(() => fresh);
}

/**
 * Saves an ML snapshot for a module
 */
export function recordMLSnapshot(moduleId: string, snapshot: MLSnapshot): void {
  setStore((prev) => ({
    ...prev,
    mlSnapshots: {
      ...(prev.mlSnapshots || {}),
      [moduleId]: snapshot,
    },
  }));
}

/**
 * Loads realistic sample data for demoing the app
 */
export function loadSampleData(): void {
  const sample = createDefaultModules();

  // Python M1 passed (13/15 marks, 87%)
  sample['python-m1'] = {
    id: 'python-m1',
    status: 'passed',
    unlocked: true,
    attempts: [
      {
        id: 'sample-att-1',
        moduleId: 'python-m1',
        variant: 'A',
        answers: {},
        mcqResults: [],
        codingResults: [],
        timePerQuestion: [12, 14, 18, 9, 20, 15, 22, 10, 16, 25, 30, 28, 40, 35, 45],
        score: 87,
        totalPoints: 13,
        maxPoints: 15,
        passed: true,
        date: new Date(Date.now() - 2 * 86400000).toISOString(),
        breakdown: {
          mcqEasy: { given: 4, answered: 4, correct: 4, points: 4, maxPoints: 4, percentage: 100 },
          mcqIntermediate: { given: 3, answered: 3, correct: 3, points: 3, maxPoints: 3, percentage: 100 },
          mcqDifficult: { given: 3, answered: 3, correct: 2, points: 2, maxPoints: 3, percentage: 67 },
          codingEasy: { given: 2, answered: 2, correct: 2, points: 2, maxPoints: 2, percentage: 100 },
          codingIntermediate: { given: 2, answered: 2, correct: 1, points: 1, maxPoints: 2, percentage: 50 },
          codingDifficult: { given: 1, answered: 1, correct: 1, points: 1, maxPoints: 1, percentage: 100 },
          total: { given: 15, answered: 15, correct: 13, points: 13, maxPoints: 15, percentage: 87 },
        },
        conceptMastery: [
          { name: 'Syntax & Indentation', mastery: 95 },
          { name: 'Variables & Types', mastery: 90 },
          { name: 'Type Conversion', mastery: 85 },
          { name: 'Input & Output', mastery: 80 },
          { name: 'Memory & Identifiers', mastery: 75 },
        ],
        weakConcepts: [],
        mistakeFingerprint: {
          conceptualGap: 1,
          syntaxSlip: 1,
          logicEdgeCase: 1,
          timePressure: 0,
          randomGuessing: 0,
        },
        archetype: 'Steady Climber',
      },
    ],
    bestScore: 87,
    lectureWatched: true,
    roadmaps: [],
    usedVariants: ['A'],
  };

  // Python M2 unlocked
  sample['python-m2'] = {
    id: 'python-m2',
    status: 'available',
    unlocked: true,
    attempts: [],
    bestScore: 0,
    lectureWatched: true,
    roadmaps: [],
    usedVariants: [],
  };

  setStore((prev) => ({
    ...prev,
    profile: {
      ...prev.profile,
      name: 'Alex Kumar',
    },
    modules: sample,
    lastActiveModuleId: 'python-m2',
  }));
}

// ----------------- Derived Stats & Computations -----------------

export function computeOverallStats(state: StoreState) {
  const allAttempts = Object.values(state.modules).flatMap((m) => m.attempts);
  const totalAttempts = allAttempts.length;

  if (totalAttempts === 0) {
    return {
      hasData: false,
      overallMastery: 0,
      learningPulse: 0,
      conceptsMastered: 0,
      totalAttempts: 0,
      passedModulesCount: 0,
      bloomedCount: 0,
      growingCount: 0,
      weakConceptsCount: 0,
    };
  }

  const passedCount = Object.values(state.modules).filter((m) => m.status === 'passed').length;
  const bestScores = Object.values(state.modules)
    .filter((m) => m.attempts.length > 0)
    .map((m) => m.bestScore);

  const avgBestScore = bestScores.length
    ? Math.round(bestScores.reduce((a, b) => a + b, 0) / bestScores.length)
    : 0;

  // Pulse formula: combines average score, recent activity, and modules passed
  const pulse = Math.min(100, Math.round(avgBestScore * 0.7 + passedCount * 3 + Math.min(allAttempts.length, 10)));

  // Count concepts with >= 70% mastery across all attempts
  const conceptMap = new Map<string, number>();
  for (const att of allAttempts) {
    for (const cm of att.conceptMastery) {
      const prev = conceptMap.get(cm.name) || 0;
      conceptMap.set(cm.name, Math.max(prev, cm.mastery));
    }
  }

  let masteredConcepts = 0;
  let weakConcepts = 0;
  conceptMap.forEach((m) => {
    if (m >= PASS_MARK) masteredConcepts++;
    else weakConcepts++;
  });

  const growingCount = Object.values(state.modules).filter(
    (m) => m.attempts.length > 0 && m.status !== 'passed'
  ).length;

  return {
    hasData: true,
    overallMastery: avgBestScore,
    learningPulse: pulse,
    conceptsMastered: masteredConcepts,
    totalAttempts,
    passedModulesCount: passedCount,
    bloomedCount: passedCount,
    growingCount,
    weakConceptsCount: weakConcepts,
  };
}

export function computeCourseProgress(state: StoreState, courseId: string) {
  const course = courses.find((c) => c.id === courseId);
  if (!course) return { passed: 0, total: 10, percentage: 0 };
  const passed = course.modules.filter((m) => state.modules[m.id]?.status === 'passed').length;
  return {
    passed,
    total: course.modules.length,
    percentage: Math.round((passed / course.modules.length) * 100),
  };
}

export function computeWeakestConcepts(state: StoreState, limit = 5): string[] {
  const allAttempts = Object.values(state.modules).flatMap((m) => m.attempts);
  const conceptAverages = new Map<string, { sum: number; count: number }>();

  for (const att of allAttempts) {
    for (const cm of att.conceptMastery) {
      const entry = conceptAverages.get(cm.name) || { sum: 0, count: 0 };
      entry.sum += cm.mastery;
      entry.count += 1;
      conceptAverages.set(cm.name, entry);
    }
  }

  const list: { name: string; avg: number }[] = [];
  conceptAverages.forEach((val, name) => {
    list.push({ name, avg: val.sum / val.count });
  });

  return list
    .filter((x) => x.avg < PASS_MARK)
    .sort((a, b) => a.avg - b.avg)
    .slice(0, limit)
    .map((x) => x.name);
}

export function getDerivedStats(state: StoreState) {
  const stats = computeOverallStats(state);
  return {
    ...stats,
    overallMasteryPct: stats.overallMastery,
  };
}
