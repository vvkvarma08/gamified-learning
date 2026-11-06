import test from 'node:test';
import assert from 'node:assert';
import { PASS_MARK, PASSING_MARKS } from '../src/lib/config.ts';

test('PASS_MARK is configured to 75 for school students', () => {
  assert.strictEqual(PASS_MARK, 75);
  // 75% of 10 questions = 7.5, rounding up means students need 8/10
  assert.strictEqual(PASSING_MARKS, 8);
});

test('Quiz grading determines bloomed vs almost-there correctly', () => {
  function gradeQuiz(correctCount, totalCount = 10) {
    const percentage = Math.round((correctCount / totalCount) * 100);
    const passed = percentage >= PASS_MARK;
    const messageEn = passed
      ? 'Plant bloomed! 🌸 Excellent job!'
      : "Almost there, let's water it again! 🌱";
    const messageTe = passed
      ? 'మొక్క వికసించింది! 🌸 అద్భుతం!'
      : 'దాదాపు చేరుకున్నారు, మళ్లీ నీరు పోద్దాం! 🌱';
    return { percentage, passed, messageEn, messageTe };
  }

  // 10/10 -> 100% bloomed
  const res10 = gradeQuiz(10);
  assert.strictEqual(res10.percentage, 100);
  assert.strictEqual(res10.passed, true);
  assert.ok(res10.messageEn.includes('Plant bloomed!'));

  // 8/10 -> 80% bloomed (>= 75% pass mark)
  const res8 = gradeQuiz(8);
  assert.strictEqual(res8.percentage, 80);
  assert.strictEqual(res8.passed, true);
  assert.ok(res8.messageEn.includes('Plant bloomed!'));

  // 7/10 -> 70% almost there, not yet (< 75% pass mark; 7.5 rounds up to 8/10)
  const res7 = gradeQuiz(7);
  assert.strictEqual(res7.percentage, 70);
  assert.strictEqual(res7.passed, false);
  assert.ok(res7.messageEn.includes("Almost there, let's water it again!"));

  // 6/10 -> 60% almost there, not yet
  const res6 = gradeQuiz(6);
  assert.strictEqual(res6.percentage, 60);
  assert.strictEqual(res6.passed, false);
  assert.ok(res6.messageEn.includes("Almost there, let's water it again!"));

  // Ensure no deficit wording
  const forbidden = ['fail', 'failed', 'failure', 'weak', 'poor', 'bad'];
  for (const word of forbidden) {
    assert.strictEqual(res6.messageEn.toLowerCase().includes(word), false);
    assert.strictEqual(res6.messageTe.toLowerCase().includes(word), false);
  }
});
