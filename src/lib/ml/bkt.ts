/**
 * Bayesian Knowledge Tracing (BKT) Engine
 * Models student knowledge acquisition per concept based on correctness observations
 */

export interface BKTParameters {
  p_init: number;  // Prior probability student knows concept initially
  p_learn: number; // Transition probability of acquiring knowledge after practice
  p_guess: number; // Probability of answering correctly without knowledge
  p_slip: number;  // Probability of slipping / incorrect response despite knowledge
}

export const DEFAULT_BKT_PARAMS: BKTParameters = {
  p_init: 0.25,
  p_learn: 0.22,
  p_guess: 0.25,
  p_slip: 0.10,
};

/**
 * Updates concept mastery probability given an observation (correct or incorrect)
 */
export function updateBKT(
  p_known: number,
  correct: boolean,
  params: BKTParameters = DEFAULT_BKT_PARAMS
): number {
  const { p_learn, p_guess, p_slip } = params;

  let numerator: number;
  let denominator: number;

  if (correct) {
    numerator = p_known * (1 - p_slip);
    denominator = numerator + (1 - p_known) * p_guess;
  } else {
    numerator = p_known * p_slip;
    denominator = numerator + (1 - p_known) * (1 - p_guess);
  }

  const p_posterior = numerator / Math.max(1e-6, denominator);
  // Knowledge transition
  const p_updated = p_posterior + (1 - p_posterior) * p_learn;

  return Math.min(0.99, Math.max(0.01, Math.round(p_updated * 10000) / 10000));
}

/**
 * Computes concept masteries for an array of concept attempts
 */
export function evaluateConceptMasteryBKT(
  concepts: Array<{ name: string; rawMastery: number; totalCount?: number; correctCount?: number }>,
  params: BKTParameters = DEFAULT_BKT_PARAMS
): Array<{ name: string; rawMastery: number; bktProbability: number; status: 'mastered' | 'needs_practice' }> {
  return concepts.map((c) => {
    let p = params.p_init;
    const isPassing = c.rawMastery >= 75;

    // Simulate multi-step observation based on score
    const steps = Math.max(2, Math.min(6, c.totalCount || 3));
    const correctSteps = Math.round((c.rawMastery / 100) * steps);

    for (let i = 0; i < steps; i++) {
      const correct = i < correctSteps;
      p = updateBKT(p, correct, params);
    }

    const bktPct = Math.round(p * 1000) / 10;
    return {
      name: c.name,
      rawMastery: c.rawMastery,
      bktProbability: bktPct,
      status: bktPct >= 75 ? 'mastered' : 'needs_practice',
    };
  });
}
