import type { ModuleNotes } from './types';
import { mathsNotes } from './maths';
import { scienceNotes } from './science';
import { englishNotes } from './english';
import { socialNotes } from './social';
import { computersNotes } from './computers';

export * from './types';

export const allModuleNotes: Record<string, ModuleNotes> = {
  ...mathsNotes,
  ...scienceNotes,
  ...englishNotes,
  ...socialNotes,
  ...computersNotes,
};

/**
 * Returns module notes for a module ID.
 * Supports exact match, Class 5/7 derived IDs, and legacy B.Tech aliases.
 */
export function getModuleNotes(moduleId: string): ModuleNotes | null {
  if (allModuleNotes[moduleId]) {
    return allModuleNotes[moduleId];
  }

  // Handle derived Class 5 / 7 module IDs (e.g., maths-g5-m1 -> maths-m1)
  const gradeMatch = moduleId.match(/^([a-z]+)-g[57]-m(\d+)$/);
  if (gradeMatch) {
    const baseId = `${gradeMatch[1]}-m${gradeMatch[2]}`;
    if (allModuleNotes[baseId]) return allModuleNotes[baseId];
  }

  // Legacy B.Tech mapping fallback
  const legacyMap: Record<string, string> = {
    'python-m1': 'maths-m1',
    'python-m2': 'maths-m2',
    'python-m3': 'maths-m3',
    'python-m4': 'maths-m4',
    'python-m5': 'maths-m5',
    'dbms-m1': 'science-m1',
    'dsa-m1': 'english-m1',
    'ml-m1': 'social-m1',
    'web-m1': 'computers-m1',
    'os-m1': 'computers-m1',
  };
  const mapped = legacyMap[moduleId];
  if (mapped && allModuleNotes[mapped]) {
    return allModuleNotes[mapped];
  }

  // Default fallback to first maths module notes
  return allModuleNotes['maths-m1'] || null;
}
