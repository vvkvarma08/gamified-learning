import type { ModuleQuizVariant, Question } from './types';
import { generateModuleQuestions } from './builder';
import { courses } from '../curriculum';

// Cache generated variants in memory for quick retrieval
const bankCache: Record<string, { A: ModuleQuizVariant; B: ModuleQuizVariant }> = {};

export function getModuleQuiz(moduleId: string, variant: 'A' | 'B' = 'A'): ModuleQuizVariant | null {
  if (!bankCache[moduleId]) {
    bankCache[moduleId] = {
      A: generateModuleQuestions(moduleId, 'A'),
      B: generateModuleQuestions(moduleId, 'B'),
    };
  }
  return bankCache[moduleId][variant] || bankCache[moduleId]['A'];
}

/**
 * Returns all Class 6 modules and variants for comprehensive bank validation
 */
export function getAllClass6ModuleIds(): string[] {
  const ids: string[] = [];
  for (const course of courses) {
    if (course.grade === 6) {
      for (const m of course.modules) {
        ids.push(m.id);
      }
    }
  }
  return ids;
}

export * from './types';
export { generateModuleQuestions } from './builder';
