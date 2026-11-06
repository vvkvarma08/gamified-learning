import modelConfig from '../../../ml/model.json';
import { evaluateConceptMasteryBKT } from './bkt';

export interface MLAnalysisResult {
  source: 'python-service' | 'ts-fallback';
  passProbability: number; // 0.0 to 1.0
  archetype: 'Sprinter' | 'Deep Diver' | 'Steady Climber' | 'Guesser at Risk';
  archetypeDetails: {
    description: string;
    badge: string;
    centroid?: number[];
  };
  bktConcepts: Array<{
    name: string;
    rawMastery: number;
    bktProbability: number;
    status: 'mastered' | 'needs_practice';
  }>;
  weakestConcepts: string[];
  predictedScore: number;
  retentionForecast: {
    stabilityDays: number;
    halfLifeDays: number;
    retentionAtDay3: number;
    retentionAtDay7: number;
    retentionAtDay14: number;
    recommendedReviewDay: number;
  };
  recommendedNextAction: string;
}

export interface StudentAttemptFeatures {
  score: number;
  totalPoints: number;
  passed: boolean;
  mcqEasyPct?: number;
  mcqInterPct?: number;
  mcqDiffPct?: number;
  codingPassRate?: number;
  avgSecondsPerQuestion?: number;
  attemptsCount?: number;
  lectureWatched?: boolean;
  assignmentDone?: boolean;
  conceptMastery?: Array<{ name: string; mastery: number }>;
}

/**
 * Runs pure TypeScript ML fallback inference with zero external service dependency
 */
export function runTypeScriptMLInference(features: StudentAttemptFeatures): MLAnalysisResult {
  const lr = modelConfig.logistic_regression;
  const km = modelConfig.kmeans_archetypes.archetypes as Record<string, { centroid: number[]; description: string; badge: string }>;

  // 1. Logistic Regression: Pass Probability
  const mcqEasy = features.mcqEasyPct ?? features.score;
  const mcqInter = features.mcqInterPct ?? features.score;
  const mcqDiff = features.mcqDiffPct ?? features.score;
  const codingRate = features.codingPassRate ?? (features.score * 0.9);
  const avgSec = features.avgSecondsPerQuestion ?? 25.0;
  const attempts = features.attemptsCount ?? 1;
  const lecture = features.lectureWatched ? 1.0 : 0.0;
  const assignment = features.assignmentDone ? 1.0 : 0.0;

  const coefs = lr.coefficients;
  const intercept = lr.intercept;

  const logit =
    intercept +
    coefs[0] * mcqEasy +
    coefs[1] * mcqInter +
    coefs[2] * mcqDiff +
    coefs[3] * codingRate +
    coefs[4] * avgSec +
    coefs[5] * attempts +
    coefs[6] * lecture +
    coefs[7] * assignment;

  // Sigmoid
  const passProb = Math.round((1.0 / (1.0 + Math.exp(-Math.max(-20, Math.min(20, logit))))) * 1000) / 1000;

  // 2. KMeans Nearest Centroid Archetype
  const currentVector = [avgSec, features.score, codingRate, mcqDiff];
  let bestArchetype: 'Sprinter' | 'Deep Diver' | 'Steady Climber' | 'Guesser at Risk' = 'Steady Climber';
  let minDistance = Infinity;

  for (const [name, arch] of Object.entries(km)) {
    const c = arch.centroid;
    const dist =
      Math.pow(currentVector[0] - c[0], 2) +
      Math.pow(currentVector[1] - c[1], 2) +
      Math.pow(currentVector[2] - c[2], 2) +
      Math.pow(currentVector[3] - c[3], 2);

    if (dist < minDistance) {
      minDistance = dist;
      bestArchetype = name as any;
    }
  }

  // 3. Bayesian Knowledge Tracing for concepts
  const rawConcepts = (features.conceptMastery || []).map((c) => ({
    name: c.name,
    rawMastery: c.mastery,
  }));
  const bktConcepts = evaluateConceptMasteryBKT(rawConcepts);
  const weakestConcepts = bktConcepts.filter((c) => c.bktProbability < 75).map((c) => c.name);

  // 4. Retention Decay Curve: R(t) = exp(-t / S)
  const baseStability = features.passed ? 8.5 : 3.0;
  const stability = Math.max(1.0, Math.round((baseStability * (features.score / 75.0)) * 10) / 10);
  const retentionForecast = {
    stabilityDays: stability,
    halfLifeDays: Math.round(stability * 0.693 * 10) / 10,
    retentionAtDay3: Math.round(Math.exp(-3.0 / stability) * 1000) / 10,
    retentionAtDay7: Math.round(Math.exp(-7.0 / stability) * 1000) / 10,
    retentionAtDay14: Math.round(Math.exp(-14.0 / stability) * 1000) / 10,
    recommendedReviewDay: Math.max(1, Math.round(stability * 0.35)),
  };

  // 5. Predicted Next Score
  const predictedScore = Math.min(
    100,
    Math.max(20, Math.round(features.score * 0.75 + (features.passed ? 15 : 5)))
  );

  return {
    source: 'ts-fallback',
    passProbability: passProb,
    archetype: bestArchetype,
    archetypeDetails: km[bestArchetype] || {
      description: 'Progressing through curriculum concepts.',
      badge: '🧗 Steady Climber',
    },
    bktConcepts,
    weakestConcepts,
    predictedScore,
    retentionForecast,
    recommendedNextAction: features.passed
      ? 'Advance to next module with high retention confidence.'
      : 'Complete 3-Day adaptive recovery roadmap before retaking assessment.',
  };
}
