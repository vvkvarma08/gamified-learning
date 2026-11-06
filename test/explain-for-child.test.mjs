import test from 'node:test';
import assert from 'node:assert';
import { explainForChild, getPlantStage, getPlantStageLabel } from '../src/lib/ml/child-report.ts';

test('getPlantStage maps mastery numbers to garden stages', () => {
  assert.strictEqual(getPlantStage(85), 'strong');
  assert.strictEqual(getPlantStage(70), 'strong');
  assert.strictEqual(getPlantStage(55), 'growing');
  assert.strictEqual(getPlantStage(40), 'growing');
  assert.strictEqual(getPlantStage(25), 'seed');
  assert.strictEqual(getPlantStage(0.85), 'strong');
  assert.strictEqual(getPlantStage(0.35), 'seed');
});

test('getPlantStageLabel returns child-friendly labels in English', () => {
  assert.strictEqual(getPlantStageLabel('strong', 'en'), 'Bloomed & Strong 🌸');
  assert.strictEqual(getPlantStageLabel('growing', 'en'), 'Growing Nicely 🌿');
  assert.strictEqual(getPlantStageLabel('seed', 'en'), 'Sprouting Seed 🌱');
});

test('explainForChild maps snapshot to encouraging child words without deficit language', () => {
  const mockSnapshot = {
    bktConcepts: [
      { name: 'Fractions', rawMastery: 90 },
      { name: 'Decimals', rawMastery: 80 },
      { name: 'Angles', rawMastery: 50 },
      { name: 'Triangles', rawMastery: 30 },
    ],
  };

  const reportEn = explainForChild(mockSnapshot, 'en', 'Ravi');
  assert.strictEqual(reportEn.bloomingCount, 2);
  assert.strictEqual(reportEn.growingCount, 1);
  assert.strictEqual(reportEn.seedCount, 1);
  assert.ok(reportEn.bannerGreeting.includes('Hi Ravi!'));
  assert.ok(reportEn.bannerGreeting.includes('2 blooming plants, 1 growing and 1 seeds'));
  assert.ok(reportEn.superpowers.some((s) => s.includes('Fractions')));
  assert.ok(reportEn.nextAdventures.some((a) => a.concept === 'Triangles'));

  // Ensure no forbidden deficit words appear
  const forbidden = ['fail', 'weak', 'poor', 'probability', 'bkt', 'archetype'];
  const textEn = JSON.stringify(reportEn).toLowerCase();
  for (const word of forbidden) {
    assert.strictEqual(textEn.includes(word), false, `Forbidden word '${word}' found in English report!`);
  }
});
