/**
 * Global configuration constants for LearnPulse for School.
 */

// Pass mark percentage required to clear a module and unlock the next (75% for school)
export const PASS_MARK = 75;

// Daily game limit in minutes
export const GAME_MINUTES_PER_DAY = 20;

// Total questions per assessment (10 questions for school)
export const TOTAL_QUESTIONS = 10;
export const MCQ_COUNT = 10;

// Points breakdown (1 mark each)
export const MCQ_POINTS = 1;
export const TOTAL_POINTS = 10;
// 75% of 10 questions = 7.5, so we round up: students need at least 8/10 (80%) to pass
export const PASSING_MARKS = 8;

// Default AI model
export const DEFAULT_GROQ_MODEL = 'llama-3.3-70b-versatile';
export const DEFAULT_OPENAI_MODEL = 'gpt-4o-mini';

// Storage keys
export const STORAGE_KEY_V2 = 'learnpulse:v2';
export const STORAGE_KEY_V3 = 'learnpulse:v3';
export const STORAGE_KEY_SCHOOL = 'learnpulse:school:v1';
export const DEV_PROFILE_KEY = 'learnpulse:dev_profile';

