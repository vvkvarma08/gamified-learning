/**
 * Comprehensive Validation Script for LearnPulse for School Question Bank
 * Validates across all 5 subjects (Maths, Science, English, Social Studies, Computers):
 * 1. 50 modules x 2 variants (A & B) = 100 variants
 * 2. Exactly 10 questions per variant = 1,000 total questions
 * 3. Type split per variant: exactly 6 MCQ, 2 True/False, 2 Fill-in-the-blank
 * 4. Unique question IDs across the entire bank
 * 5. Exactly 4 options for MCQ/Fill-blank, 2 options for True/False
 * 6. Valid answer index and kind hint on every question
 * 7. Non-empty whyWrong entry for every incorrect option (Mistake Detective)
 * 8. reviewed: false flag present for teacher workflow
 * 9. Zero coding questions
 */

import { getAllClass6ModuleIds, getModuleQuiz } from '../src/lib/question-bank/index.ts';

const moduleIds = getAllClass6ModuleIds();
let totalErrors = 0;
const seenIds = new Set();
let totalMcq = 0;
let totalTf = 0;
let totalFib = 0;

console.log('--- STARTING SCHOOL QUESTION BANK VALIDATION ---');
console.log(`Found ${moduleIds.length} modules to validate across 5 subjects.`);

if (moduleIds.length !== 50) {
  console.error(`[ERROR] Expected 50 modules, got ${moduleIds.length}`);
  totalErrors++;
}

for (const modId of moduleIds) {
  for (const variant of ['A', 'B']) {
    const vData = getModuleQuiz(modId, variant);
    if (!vData) {
      console.error(`[ERROR] Missing variant ${variant} in ${modId}`);
      totalErrors++;
      continue;
    }

    const questions = vData.mcq || [];
    if (questions.length !== 10) {
      console.error(`[ERROR] ${modId} Variant ${variant} question count is ${questions.length}, expected 10`);
      totalErrors++;
    }

    let mcqCount = 0;
    let tfCount = 0;
    let fibCount = 0;

    for (const q of questions) {
      // 1. Unique ID
      if (seenIds.has(q.id)) {
        console.error(`[ERROR] Duplicate question ID detected: ${q.id}`);
        totalErrors++;
      }
      seenIds.add(q.id);

      // 2. Question type count
      if (q.type === 'mcq' || !q.type) mcqCount++;
      else if (q.type === 'true-false') tfCount++;
      else if (q.type === 'fill-blank') fibCount++;
      else {
        console.error(`[ERROR] Unknown question type: ${q.type} in ${q.id}`);
        totalErrors++;
      }

      // 3. Difficulty check
      if (!['Easy', 'Intermediate', 'Difficult'].includes(q.difficulty)) {
        console.error(`[ERROR] Invalid difficulty: ${q.difficulty} in ${q.id}`);
        totalErrors++;
      }

      // 4. Options count check
      if (q.type === 'true-false') {
        if (!Array.isArray(q.options) || q.options.length !== 2) {
          console.error(`[ERROR] True/False question ${q.id} must have 2 options`);
          totalErrors++;
        }
      } else {
        if (!Array.isArray(q.options) || q.options.length !== 4) {
          console.error(`[ERROR] Question ${q.id} must have 4 options`);
          totalErrors++;
        }
      }

      // 5. Valid answer index
      if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) {
        console.error(`[ERROR] Question ${q.id} has invalid answer index ${q.answer}`);
        totalErrors++;
      }

      // 6. Hint check
      if (!q.hint || typeof q.hint !== 'string' || q.hint.trim().length === 0) {
        console.error(`[ERROR] Question ${q.id} missing hint`);
        totalErrors++;
      }

      // 7. whyWrong check for incorrect options
      if (!q.whyWrong) {
        console.error(`[ERROR] Question ${q.id} missing whyWrong object`);
        totalErrors++;
      } else {
        for (let optIdx = 0; optIdx < q.options.length; optIdx++) {
          if (optIdx !== q.answer) {
            const whyText = q.whyWrong[optIdx];
            if (!whyText || typeof whyText !== 'string' || whyText.trim().length === 0) {
              console.error(`[ERROR] Question ${q.id} missing whyWrong for option ${optIdx}`);
              totalErrors++;
            }
          }
        }
      }

      // 8. Teacher review marker check
      if (q.reviewed !== false) {
        console.error(`[ERROR] Question ${q.id} should have reviewed: false`);
        totalErrors++;
      }

      // 9. Concept and explanation check
      if (!q.concept || !q.explanation) {
        console.error(`[ERROR] Question ${q.id} missing concept or explanation`);
        totalErrors++;
      }
    }

    if (mcqCount !== 6 || tfCount !== 2 || fibCount !== 2) {
      console.error(
        `[ERROR] ${modId} Variant ${variant} question type split mismatch: MCQ=${mcqCount} (exp 6), TrueFalse=${tfCount} (exp 2), FillBlank=${fibCount} (exp 2)`
      );
      totalErrors++;
    }

    totalMcq += mcqCount;
    totalTf += tfCount;
    totalFib += fibCount;
  }
}

console.log('-----------------------------------------');
console.log(`Question Bank Validation Results:`);
console.log(`- Total Modules Validated: ${moduleIds.length} (5 subjects x 10 modules)`);
console.log(`- Total Variants Validated: ${moduleIds.length * 2}`);
console.log(`- Total Questions: ${seenIds.size} (Expected: 1,000)`);
console.log(`  * Multiple Choice (MCQ): ${totalMcq} (Expected: 600)`);
console.log(`  * True / False: ${totalTf} (Expected: 200)`);
console.log(`  * Fill In The Blank: ${totalFib} (Expected: 200)`);
console.log(`- Total Coding Questions: 0 (Strictly 0 for School)`);
console.log(`- Total Errors Detected: ${totalErrors}`);

if (totalErrors > 0) {
  console.error(`\n❌ Question bank validation FAILED with ${totalErrors} error(s).`);
  process.exit(1);
} else {
  console.log('\n✅ ALL 1,000 SCHOOL QUESTIONS VALIDATED SUCCESSFULLY!');
  process.exit(0);
}
