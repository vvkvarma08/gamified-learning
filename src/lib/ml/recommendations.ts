import { allGames } from '@/lib/games';

export interface GameRecommendation {
  moduleId: string;
  gameId: string;
  gameTitle: string;
  subject: string;
  recommendedDifficulty: 'easy' | 'medium' | 'hard';
  recommendedMode: 'learning' | 'challenge';
  reason: string;
  targetConcept: string;
}

export interface AdaptiveProfile {
  studentLevel: 'exploring' | 'growing' | 'master';
  recommendedTimerSeconds: number;
  adaptiveAdvice: string;
  recommendations: GameRecommendation[];
}

/**
 * Computes adaptive game difficulty and recommendations from game attempts and BKT concepts
 */
export function computeAdaptiveRecommendations(
  recentAttempts: Array<{
    moduleId: string;
    gameId: string;
    accuracyPercentage: number;
    score: number;
    completed: boolean;
  }> = [],
  bktConcepts: Array<{ name: string; rawMastery: number }> = []
): AdaptiveProfile {
  // 1. Calculate overall recent accuracy
  const totalAttempts = recentAttempts.length;
  const avgAccuracy =
    totalAttempts > 0
      ? recentAttempts.reduce((acc, curr) => acc + (curr.accuracyPercentage || 0), 0) / totalAttempts
      : 80;

  // 2. Determine student adaptive level
  let studentLevel: 'exploring' | 'growing' | 'master' = 'growing';
  let defaultDiff: 'easy' | 'medium' | 'hard' = 'medium';
  let defaultMode: 'learning' | 'challenge' = 'challenge';
  let timer = 180;
  let advice = 'Great pace! Continue with standard Challenge Mode to build mastery.';

  if (avgAccuracy < 65) {
    studentLevel = 'exploring';
    defaultDiff = 'easy';
    defaultMode = 'learning';
    timer = 240;
    advice = 'Take your time in Learning Mode (untimed) to explore concepts with AI companion hints!';
  } else if (avgAccuracy > 88) {
    studentLevel = 'master';
    defaultDiff = 'hard';
    defaultMode = 'challenge';
    timer = 150;
    advice = 'Outstanding mastery! Try Hard Difficulty in Challenge Mode for bonus score multipliers.';
  }

  // 3. Match lowest mastery concepts to 3D games
  const sortedConcepts = [...bktConcepts].sort((a, b) => a.rawMastery - b.rawMastery);
  const weakConcepts = sortedConcepts.slice(0, 3);

  const recommendations: GameRecommendation[] = [];

  // Default suggested games across subjects
  const defaultModules = ['maths-m1', 'science-m2', 'computers-m1', 'english-m1', 'social-m1'];

  for (const modId of defaultModules) {
    const game = allGames[modId];
    if (game && recommendations.length < 3) {
      const subject = modId.split('-')[0];
      recommendations.push({
        moduleId: modId,
        gameId: game.gameType,
        gameTitle: game.title.en,
        subject,
        recommendedDifficulty: defaultDiff,
        recommendedMode: defaultMode,
        reason: `Level up your ${subject.toUpperCase()} skills with 3D interactive challenges.`,
        targetConcept: game.title.en,
      });
    }
  }

  return {
    studentLevel,
    recommendedTimerSeconds: timer,
    adaptiveAdvice: advice,
    recommendations,
  };
}

