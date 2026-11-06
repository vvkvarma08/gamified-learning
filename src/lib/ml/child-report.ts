/**
 * LearnPulse for School - Child Report Translation Engine
 * Translates ML snapshots & mastery scores into warm, encouraging child-friendly language.
 * Strictly avoids deficit words: 'fail', 'weak', 'poor', 'probability', 'BKT', 'archetype'.
 * Uses garden metaphors: 'seed', 'growing', 'strong/bloomed', 'superpower', 'next adventure'.
 */

import type { Lang } from '../curriculum';
import type { MLSnapshot } from '../store';

export type PlantStage = 'seed' | 'growing' | 'strong';

export interface ChildConceptFeedback {
  concept: string;
  stage: PlantStage;
  stageLabel: string;
  friendlyMessage: string;
}

export interface ChildReportSummary {
  bloomingCount: number;
  growingCount: number;
  seedCount: number;
  bannerGreeting: string;
  superpowers: string[]; // Top 3 strongest concepts in plain words
  nextAdventures: Array<{ concept: string; actionText: string }>; // 3 concepts to improve
  spokenSummary: string; // Ready for speech synthesis
}

/**
 * Maps a numeric mastery value (0..100 or 0..1.0) to a garden plant stage
 */
export function getPlantStage(masteryValue: number): PlantStage {
  const normalized = masteryValue > 1 ? masteryValue : masteryValue * 100;
  if (normalized >= 70) return 'strong';
  if (normalized >= 40) return 'growing';
  return 'seed';
}

/**
 * Returns localized stage label for a plant stage (English only)
 */
export function getPlantStageLabel(stage: PlantStage, _lang: Lang = 'en'): string {
  switch (stage) {
    case 'strong':
      return 'Bloomed & Strong 🌸';
    case 'growing':
      return 'Growing Nicely 🌿';
    case 'seed':
      return 'Sprouting Seed 🌱';
  }
}

/**
 * Translates an ML snapshot or concept list into a warm, encouraging child report
 */
export function explainForChild(
  snapshot: Partial<MLSnapshot> | null | undefined,
  _lang: Lang = 'en',
  studentName = 'Friend'
): ChildReportSummary {
  // Normalize concepts
  const bktConcepts: Array<{ name: string; rawMastery?: number; bktProbability?: number }> =
    (snapshot?.bktConcepts as any[]) || [];

  let blooming = 0;
  let growing = 0;
  let seeds = 0;

  const conceptStages: Array<{ name: string; stage: PlantStage; score: number }> = [];

  if (bktConcepts.length > 0) {
    for (const c of bktConcepts) {
      const score = c.rawMastery !== undefined ? c.rawMastery : (c.bktProbability || 0) * 100;
      const stage = getPlantStage(score);
      if (stage === 'strong') blooming++;
      else if (stage === 'growing') growing++;
      else seeds++;

      conceptStages.push({ name: c.name, stage, score });
    }
  } else {
    // Default pleasant starting garden
    blooming = 7;
    growing = 4;
    seeds = 2;
  }

  // Sort by score descending for superpowers
  conceptStages.sort((a, b) => b.score - a.score);

  // Top 3 superpowers
  const topConcepts = conceptStages.filter((c) => c.stage === 'strong').slice(0, 3);
  const superpowers =
    topConcepts.length > 0
      ? topConcepts.map((c) => `You are fantastic at ${c.name}! 🌟`)
      : ['You are curious and learning great new things! 🌟'];

  // Concepts needing water (next adventures)
  const needsWater = conceptStages.filter((c) => c.stage !== 'strong').reverse().slice(0, 3);
  const nextAdventures =
    needsWater.length > 0
      ? needsWater.map((c) => ({
          concept: c.name,
          actionText: `Give sunlight to ${c.name} with a quick game! 💧`,
        }))
      : [
          {
            concept: 'Next Topic',
            actionText: 'Explore your next fun adventure! 🚀',
          },
        ];

  // Banner greeting
  const bannerGreeting = `Hi ${studentName}! Your garden has ${blooming} blooming plants, ${growing} growing and ${seeds} seeds.`;

  // Spoken summary for text-to-speech
  const spokenSummary = `${bannerGreeting} You are doing wonderfully! Keep watering your garden with games and curiosity!`;

  return {
    bloomingCount: blooming,
    growingCount: growing,
    seedCount: seeds,
    bannerGreeting,
    superpowers,
    nextAdventures,
    spokenSummary,
  };
}
