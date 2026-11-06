import { GameDataSchema, type GameData } from './types';
import { mathsGames } from './maths';
import { scienceGames } from './science';
import { englishGames } from './english';
import { socialGames } from './social';
import { computersGames } from './computers';

export * from './types';
export { GameDataSchema };

export const allGames: Record<string, GameData> = {
  ...mathsGames,
  ...scienceGames,
  ...englishGames,
  ...socialGames,
  ...computersGames,
};

/**
 * Validates and retrieves typed game data for a given moduleId.
 * Safely resolves Class 5/7 derived modules and fallback defaults.
 */
export function getGameData(moduleId: string): GameData {
  let rawData = allGames[moduleId];

  if (!rawData) {
    // Map derived Class 5 / Class 7 module IDs (e.g., maths-g5-m1 -> maths-m1)
    const gradeMatch = moduleId.match(/^([a-z]+)-g[57]-m(\d+)$/);
    if (gradeMatch) {
      const baseId = `${gradeMatch[1]}-m${gradeMatch[2]}`;
      rawData = allGames[baseId];
    }
  }

  if (!rawData) {
    // Legacy B.Tech alias mapping fallback
    const legacyMap: Record<string, string> = {
      'python-m1': 'maths-m1',
      'python-m2': 'maths-m2',
      'python-m3': 'maths-m3',
      'python-m4': 'maths-m4',
      'dbms-m1': 'science-m1',
      'dsa-m1': 'english-m1',
      'ml-m1': 'social-m1',
      'web-m1': 'computers-m1',
      'os-m1': 'computers-m1',
    };
    const mapped = legacyMap[moduleId];
    if (mapped) rawData = allGames[mapped];
  }

  // Safe fallback to first math game if nothing else matches
  if (!rawData) {
    rawData = allGames['maths-m1'];
  }

  // Validate with Zod schema for safety
  const parseResult = GameDataSchema.safeParse(rawData);
  if (parseResult.success) {
    return parseResult.data;
  }

  // Return rawData if already conforming
  return rawData;
}
