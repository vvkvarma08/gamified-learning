export type Difficulty = 'Easy' | 'Intermediate' | 'Difficult';
export type QuestionType = 'mcq' | 'true-false' | 'fill-blank';

export interface Question {
  id: string;
  concept: string;
  difficulty: Difficulty;
  type?: QuestionType; // 'mcq' (default), 'true-false', or 'fill-blank'
  question: string;
  options: string[]; // 4 options for mcq & fill-blank, 2 for true-false ['True', 'False']
  answer: number; // 0-based index of correct option
  hint?: string; // Kind clue for the child
  whyWrong?: Record<number, string> | string[]; // One-line whyWrong for each wrong option (used by Mistake Detective)
  explanation: string;
  reviewed?: boolean; // false by default so a teacher can approve later
}

// Backward-compatible alias for existing imports
export type McqQuestion = Question;
export type MCQQuestion = Question;

export interface ModuleQuizVariant {
  variant: 'A' | 'B';
  mcq: Question[]; // exactly 10 questions: 6 MCQ, 2 True/False, 2 Fill-in-the-blank
  coding?: any[]; // optional legacy field
}

export type CourseModuleBank = Record<string, { A: ModuleQuizVariant; B: ModuleQuizVariant }>;
