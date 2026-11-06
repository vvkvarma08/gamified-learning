import type { ModuleQuizVariant, CourseModuleBank } from './types';
import { pythonM1VariantA, pythonM1VariantB } from './python/m1';
import { pythonM2VariantA, pythonM2VariantB } from './python/m2';
import { pythonM3VariantA, pythonM3VariantB } from './python/m3';
import { pythonM4VariantA, pythonM4VariantB } from './python/m4';
import { pythonM5VariantA, pythonM5VariantB } from './python/m5';
import { pythonM6VariantA, pythonM6VariantB } from './python/m6';
import { pythonM7VariantA, pythonM7VariantB } from './python/m7';
import { pythonM8VariantA, pythonM8VariantB } from './python/m8';
import { pythonM9VariantA, pythonM9VariantB } from './python/m9';
import { pythonM10VariantA, pythonM10VariantB } from './python/m10';

export const pythonQuestionBank: CourseModuleBank = {
  'python-m1': { A: pythonM1VariantA, B: pythonM1VariantB },
  'python-m2': { A: pythonM2VariantA, B: pythonM2VariantB },
  'python-m3': { A: pythonM3VariantA, B: pythonM3VariantB },
  'python-m4': { A: pythonM4VariantA, B: pythonM4VariantB },
  'python-m5': { A: pythonM5VariantA, B: pythonM5VariantB },
  'python-m6': { A: pythonM6VariantA, B: pythonM6VariantB },
  'python-m7': { A: pythonM7VariantA, B: pythonM7VariantB },
  'python-m8': { A: pythonM8VariantA, B: pythonM8VariantB },
  'python-m9': { A: pythonM9VariantA, B: pythonM9VariantB },
  'python-m10': { A: pythonM10VariantA, B: pythonM10VariantB },
};

export function getPythonQuizVariant(moduleId: string, variant: 'A' | 'B'): ModuleQuizVariant | null {
  const mod = pythonQuestionBank[moduleId];
  if (!mod) return null;
  return mod[variant] || mod.A;
}
