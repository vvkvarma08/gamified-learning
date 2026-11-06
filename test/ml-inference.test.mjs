import test from 'node:test';
import assert from 'node:assert';
import { updateBKT, evaluateConceptMasteryBKT } from '../src/lib/ml/bkt.ts';
import { runTypeScriptMLInference } from '../src/lib/ml/inference.ts';

test('Bayesian Knowledge Tracing - Correct Observation Increases Mastery', () => {
  const pInit = 0.25;
  const pAfterCorrect = updateBKT(pInit, true);
  assert.ok(pAfterCorrect > pInit, `Expected pAfterCorrect (${pAfterCorrect}) > pInit (${pInit})`);
});

test('Bayesian Knowledge Tracing - Incorrect Observation Decreases or Dampens Mastery', () => {
  const pInit = 0.50;
  const pAfterWrong = updateBKT(pInit, false);
  assert.ok(pAfterWrong < pInit, `Expected pAfterWrong (${pAfterWrong}) < pInit (${pInit})`);
});

test('Concept Mastery Evaluation with BKT', () => {
  const concepts = [
    { name: 'Variables', rawMastery: 90, totalCount: 4, correctCount: 4 },
    { name: 'Pointers', rawMastery: 20, totalCount: 4, correctCount: 1 },
  ];
  const evaluated = evaluateConceptMasteryBKT(concepts);
  assert.strictEqual(evaluated.length, 2);
  assert.strictEqual(evaluated[0].status, 'mastered');
  assert.strictEqual(evaluated[1].status, 'needs_practice');
  assert.ok(evaluated[0].bktProbability > evaluated[1].bktProbability);
});

test('TypeScript ML Fallback Inference - Archetype and Pass Probability', () => {
  const features = {
    score: 88,
    totalPoints: 31,
    passed: true,
    mcqEasyPct: 100,
    mcqInterPct: 90,
    mcqDiffPct: 80,
    codingPassRate: 95,
    avgSecondsPerQuestion: 12,
    attemptsCount: 1,
    lectureWatched: true,
    assignmentDone: true,
    conceptMastery: [
      { name: 'Functions', mastery: 85 },
      { name: 'Scope', mastery: 90 },
    ],
  };

  const res = runTypeScriptMLInference(features);
  assert.strictEqual(res.source, 'ts-fallback');
  assert.ok(res.passProbability >= 0.70, `High pass probability expected, got ${res.passProbability}`);
  assert.ok(['Sprinter', 'Deep Diver', 'Steady Climber', 'Guesser at Risk'].includes(res.archetype));
  assert.ok(res.retentionForecast.stabilityDays > 0);
  assert.ok(res.retentionForecast.retentionAtDay7 > 0);
});
