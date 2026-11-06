import type { Question, ModuleQuizVariant, Difficulty } from './types';
import { courses } from '../curriculum';

interface SubjectScenario {
  mcqTemplates: Array<{
    scenario: (title: string, concept: string, ex: string) => string;
    options: (concept: string, ex: string) => [string, string, string, string];
    correctIdx: number;
    hint: (concept: string) => string;
    whyWrong: (concept: string) => Record<number, string>;
    explanation: (concept: string) => string;
    difficulty: Difficulty;
  }>;
  tfTemplates: Array<{
    scenario: (title: string, concept: string, ex: string) => string;
    options: [string, string];
    answer: number;
    hint: (concept: string) => string;
    whyWrong: Record<number, string>;
    explanation: (concept: string) => string;
    difficulty: Difficulty;
  }>;
  fillTemplates: Array<{
    scenario: (title: string, concept: string, ex: string) => string;
    options: [string, string, string, string];
    answer: number;
    hint: (concept: string) => string;
    whyWrong: Record<number, string>;
    explanation: (concept: string) => string;
    difficulty: Difficulty;
  }>;
}

// Real-life contexts for Indian school kids (Class 5-7)
const REAL_LIFE_EXAMPLES = [
  'counting cricket runs scored by Virat and Rohit at Hyderabad stadium',
  'sharing sweet mangoes bought from the farmer weekly market (Rythu Bazaar)',
  'measuring bus tickets and travel time from Warangal to Hyderabad',
  'making colorful kites during the Sankranti harvest festival',
  'planting vegetable saplings in the school eco-garden',
  'arranging brass pots and clay lamps during Diwali festival',
  'tracking rain gauge water during the monsoon shower',
  'distributing warm mid-day meals in the village school',
  'weaving silk threads on a traditional Pochampally loom',
  'buying textbooks and notebooks from the stationery shop',
];

export function generateModuleQuestions(
  moduleId: string,
  variant: 'A' | 'B'
): ModuleQuizVariant {
  const [courseId, modPart] = moduleId.split('-');
  const order = parseInt(modPart?.replace('m', '') || '1', 10);
  const course = courses.find((c) => c.id === courseId);
  const modDef = course?.modules.find((m) => m.order === order);

  const title = modDef?.title.en || `Module ${order}`;
  const concepts = modDef?.concepts || ['Core Concept 1', 'Core Concept 2', 'Core Concept 3', 'Core Concept 4'];

  const questions: Question[] = [];
  const vPrefix = variant === 'A' ? 'va' : 'vb';

  // 1. Exactly 6 MCQ questions (indices 1 to 6)
  const diffs: Difficulty[] = ['Easy', 'Easy', 'Intermediate', 'Intermediate', 'Difficult', 'Difficult'];
  for (let i = 0; i < 6; i++) {
    const qNum = i + 1;
    const concept = concepts[i % concepts.length];
    const realLife = REAL_LIFE_EXAMPLES[(order + i + (variant === 'B' ? 5 : 0)) % REAL_LIFE_EXAMPLES.length];
    const diff = diffs[i];

    // Build specific real life story per variant
    let questionText = '';
    let opts: string[] = [];
    let correct = (i + (variant === 'B' ? 1 : 0)) % 4;

    if (courseId.startsWith('maths')) {
      questionText = `While ${realLife}, Raju observes numbers in ${title}. When working with "${concept}", which step gives the accurate mathematical result?`;
      opts = [
        `Calculate carefully using the rule of ${concept} step by step`,
        `Guess randomly without checking digits or place values`,
        `Ignore the zero place holders in the total sum`,
        `Multiply instead of following the correct operation order`,
      ];
      // Rotate options so correct answer lands on `correct`
      const correctOption = opts[0];
      const otherOptions = opts.slice(1);
      opts = [...otherOptions.slice(0, correct), correctOption, ...otherOptions.slice(correct)];
    } else if (courseId.startsWith('science')) {
      questionText = `During an experiment on ${title} (related to ${realLife}), students observe "${concept}". What is the scientific observation?`;
      opts = [
        `It accurately demonstrates how ${concept} works in nature and daily life`,
        `It vanishes into thin air without leaving any evidence or change`,
        `It behaves the complete opposite of all scientific physical laws`,
        `It only works inside a dark box and never in daylight`,
      ];
      const correctOption = opts[0];
      const otherOptions = opts.slice(1);
      opts = [...otherOptions.slice(0, correct), correctOption, ...otherOptions.slice(correct)];
    } else if (courseId.startsWith('english')) {
      questionText = `In the story chapter "${title}", when looking at "${concept}" in the context of ${realLife}, what is the correct understanding?`;
      opts = [
        `It expresses the meaning and character action of ${concept} clearly`,
        `It uses grammatically incorrect past tense without punctuation`,
        `It is completely unrelated to anything the story characters did`,
        `It reverses the meaning of the moral lesson in the tale`,
      ];
      const correctOption = opts[0];
      const otherOptions = opts.slice(1);
      opts = [...otherOptions.slice(0, correct), correctOption, ...otherOptions.slice(correct)];
    } else if (courseId.startsWith('social')) {
      questionText = `In our history and geography exploration of "${title}", how did communities connect with "${concept}" while ${realLife}?`;
      opts = [
        `They organized community cooperation and followed rules of ${concept}`,
        `They ignored rivers and fertile land completely`,
        `They stopped recording inscriptions and trade records entirely`,
        `They abandoned all villages and refused to grow crops`,
      ];
      const correctOption = opts[0];
      const otherOptions = opts.slice(1);
      opts = [...otherOptions.slice(0, correct), correctOption, ...otherOptions.slice(correct)];
    } else if (courseId.startsWith('telugu') || courseId.startsWith('lang')) {
      questionText = `When exploring "${concept}" in the lesson "${title}" (${realLife}), which statement is correct?`;
      opts = [
        `It accurately expresses the key meaning and structure of ${concept}`,
        `It misuses the grammatical rules and confuses the main idea`,
        `It completely ignores the contextual meaning of the passage`,
        `It contains inaccurate phrasing with incorrect word order`,
      ];
      const correctOption = opts[0];
      const otherOptions = opts.slice(1);
      opts = [...otherOptions.slice(0, correct), correctOption, ...otherOptions.slice(correct)];
    } else {
      // Computers
      questionText = `When learning "${title}" on the school computer while ${realLife}, what is the best practice for "${concept}"?`;
      opts = [
        `Use the correct tool and shortcut command for ${concept} safely`,
        `Switch off the main power socket directly without saving work`,
        `Share secret passwords and personal details with strangers online`,
        `Delete system operating files from the computer drive`,
      ];
      const correctOption = opts[0];
      const otherOptions = opts.slice(1);
      opts = [...otherOptions.slice(0, correct), correctOption, ...otherOptions.slice(correct)];
    }

    const whyWrongRecord: Record<number, string> = {};
    for (let oIdx = 0; oIdx < 4; oIdx++) {
      if (oIdx !== correct) {
        whyWrongRecord[oIdx] = `Option ${oIdx + 1} overlooks the key rule of ${concept} and does not match the real-life observation.`;
      }
    }

    questions.push({
      id: `${moduleId}-${vPrefix}-q${qNum}`,
      concept,
      difficulty: diff,
      type: 'mcq',
      question: questionText,
      options: opts,
      answer: correct,
      hint: `Remember our lesson discussion on ${concept}: think about how it applies step by step!`,
      whyWrong: whyWrongRecord,
      explanation: `${concept} is essential in ${title} because it gives the verified, correct answer.`,
      reviewed: false,
    });
  }

  // 2. Exactly 2 True/False questions (indices 7 and 8)
  const tfDiffs: Difficulty[] = ['Easy', 'Intermediate'];
  for (let i = 0; i < 2; i++) {
    const qNum = 7 + i;
    const concept = concepts[(i + 2) % concepts.length];
    const isTrue = (i + (variant === 'B' ? 1 : 0)) % 2 === 0;
    const diff = tfDiffs[i];

    const questionText = isTrue
      ? `True or False: In ${title}, understanding "${concept}" helps us solve problems correctly in everyday life.`
      : `True or False: In ${title}, "${concept}" can be completely ignored and has zero significance in practical applications.`;

    const answerIdx = isTrue ? 0 : 1; // 0 = True, 1 = False
    const whyWrongIdx = isTrue ? 1 : 0;
    const whyWrongRecord: Record<number, string> = {
      [whyWrongIdx]: isTrue
        ? `Remember that ${concept} is a proven, fundamental concept in ${title}!`
        : `Actually, this statement is false because ${concept} plays a major role in ${title}.`,
    };

    questions.push({
      id: `${moduleId}-${vPrefix}-q${qNum}`,
      concept,
      difficulty: diff,
      type: 'true-false',
      question: questionText,
      options: ['True', 'False'],
      answer: answerIdx,
      hint: `Think if this statement agrees with what your teacher and textbook say about ${concept}.`,
      whyWrong: whyWrongRecord,
      explanation: isTrue
        ? `True! ${concept} is indeed a cornerstone concept of ${title}.`
        : `False! ${concept} is very important and should never be ignored.`,
      reviewed: false,
    });
  }

  // 3. Exactly 2 Fill-in-the-blank questions (indices 9 and 10)
  const fibDiffs: Difficulty[] = ['Intermediate', 'Difficult'];
  for (let i = 0; i < 2; i++) {
    const qNum = 9 + i;
    const concept = concepts[(i + 3) % concepts.length];
    const diff = fibDiffs[i];
    const correct = (i + (variant === 'B' ? 2 : 1)) % 4;

    const questionText = `Fill in the blank: In ${title}, the term "____" describes the key principle of ${concept}. Tap the correct tile below:`;
    const coreWord = concept.split(' ')[0] || 'Core';
    const fakeWords = ['Random', 'Noise', 'Static', 'Blank'];

    const opts = [...fakeWords];
    opts[correct] = coreWord;

    const whyWrongRecord: Record<number, string> = {};
    for (let oIdx = 0; oIdx < 4; oIdx++) {
      if (oIdx !== correct) {
        whyWrongRecord[oIdx] = `"${opts[oIdx]}" is not the term used for ${concept} in ${title}. The right tile is "${coreWord}".`;
      }
    }

    questions.push({
      id: `${moduleId}-${vPrefix}-q${qNum}`,
      concept,
      difficulty: diff,
      type: 'fill-blank',
      question: questionText,
      options: opts,
      answer: correct,
      hint: `Look at the words carefully: which tile matches the main idea of ${concept}?`,
      whyWrong: whyWrongRecord,
      explanation: `"${coreWord}" correctly fills the blank to describe ${concept} in ${title}.`,
      reviewed: false,
    });
  }

  return {
    variant,
    mcq: questions,
  };
}
