import test from 'node:test';
import assert from 'node:assert';
import { allGames } from '../src/lib/games/index.ts';
import { GameDataSchema } from '../src/lib/games/types.ts';

test('All 50 Class 6 game data modules pass strict Zod validation', () => {
  const gameEntries = Object.entries(allGames);
  assert.strictEqual(gameEntries.length, 50, 'Expected exactly 50 Class 6 game modules');

  for (const [moduleId, gameData] of gameEntries) {
    const parsed = GameDataSchema.safeParse(gameData);
    assert.strictEqual(
      parsed.success,
      true,
      `Game data validation failed for module ${moduleId}: ${JSON.stringify(parsed.error?.issues)}`
    );

    // Verify 3 levels (easy, medium, hard)
    assert.strictEqual(gameData.levels.length, 3, `Module ${moduleId} must have 3 levels`);
    const levels = gameData.levels.map((l) => l.level);
    assert.deepStrictEqual(levels, ['easy', 'medium', 'hard']);

    // Verify English text exists and is non-empty
    assert.ok(gameData.title.en.length > 0, `Module ${moduleId} missing title.en`);
    assert.ok(gameData.instructions.en.length > 0, `Module ${moduleId} missing instructions.en`);
    assert.ok(gameData.hint.en.length > 0, `Module ${moduleId} missing hint.en`);
  }
});

test('Every subject uses distinct 3D game engines and neighbouring modules alternate', () => {
  const expectedSubjectEngines = {
    maths: ['projectile', 'number-escape'],
    science: ['body-explorer', 'space-mission'],
    english: ['word-detective', 'story-adventure'],
    social: ['civilization-builder', 'world-explorer'],
    computers: ['coding-robot', 'circuit-master'],
  };

  for (const [sub, expectedEngines] of Object.entries(expectedSubjectEngines)) {
    const subGames = [];
    for (let i = 1; i <= 10; i++) {
      const g = allGames[`${sub}-m${i}`];
      assert.ok(g, `Missing game for ${sub}-m${i}`);
      subGames.push(g);
    }

    // Verify all games in this subject use the expected subject 3D engines
    for (const g of subGames) {
      assert.ok(
        expectedEngines.includes(g.gameType),
        `Subject ${sub} module ${g.moduleId} uses unexpected gameType '${g.gameType}', expected one of ${expectedEngines.join(', ')}`
      );
    }

    // Verify neighbouring modules alternate between game engines
    for (let i = 0; i < subGames.length - 1; i++) {
      assert.notStrictEqual(
        subGames[i].gameType,
        subGames[i + 1].gameType,
        `Neighbouring modules ${subGames[i].moduleId} and ${subGames[i + 1].moduleId} have identical gameType '${subGames[i].gameType}'`
      );
    }
  }
});
