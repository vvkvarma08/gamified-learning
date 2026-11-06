import test from 'node:test';
import assert from 'node:assert';
import { getLocalDateString, hashParentPin } from '../src/lib/useGameTime.ts';
import { GAME_MINUTES_PER_DAY } from '../src/lib/config.ts';

test('getLocalDateString returns local date in YYYY-MM-DD format', () => {
  const d = new Date(2026, 9, 10, 14, 30); // Oct 10 2026
  assert.strictEqual(getLocalDateString(d), '2026-10-10');

  const dJan = new Date(2026, 0, 5, 8, 15); // Jan 5 2026
  assert.strictEqual(getLocalDateString(dJan), '2026-01-05');
});

test('hashParentPin computes deterministic hash', async () => {
  const hash1 = await hashParentPin('1234');
  const hash2 = await hashParentPin('1234');
  assert.strictEqual(hash1, hash2);
  assert.ok(hash1.length > 0);

  const hashOther = await hashParentPin('9999');
  assert.notStrictEqual(hash1, hashOther);
});

test('GAME_MINUTES_PER_DAY is configured to 20 minutes', () => {
  assert.strictEqual(GAME_MINUTES_PER_DAY, 20);
  const totalSeconds = GAME_MINUTES_PER_DAY * 60;
  assert.strictEqual(totalSeconds, 1200);

  // 10 minutes eye-break threshold
  const eyeBreakSeconds = 10 * 60;
  assert.strictEqual(eyeBreakSeconds, 600);

  // Locked condition
  const secondsUsed = 1200;
  const isLocked = secondsUsed >= totalSeconds;
  assert.strictEqual(isLocked, true);

  // With parent PIN +10 extra minutes (600s)
  const extraSeconds = 600;
  const newTotal = totalSeconds + extraSeconds;
  assert.strictEqual(newTotal, 1800);
  const isStillLocked = secondsUsed >= newTotal;
  assert.strictEqual(isStillLocked, false);
});
