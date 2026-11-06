import type { GameData } from './types';

export const englishGames: Record<string, GameData> = {
  'english-m1': {
    moduleId: 'english-m1',
    gameType: 'word-detective',
    title: { en: 'Word Detective 3D: Nouns & Pronouns Case', te: 'Word Detective 3D: Nouns & Pronouns Case' },
    instructions: {
      en: 'Inspect the 3D detective office to crack grammatical cases and parts of speech clues.',
      te: 'Inspect the 3D detective office to crack grammatical cases and parts of speech clues.',
    },
    hint: {
      en: 'Proper nouns name specific people or places; pronouns replace nouns to avoid repetition.',
      te: 'Proper nouns name specific people or places; pronouns replace nouns to avoid repetition.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Find the collective noun that names a group.', te: 'Find the collective noun that names a group.' },
        data: {
          caseTitle: 'The Case of the Collective Assembly',
          clue: 'The detective found a report: "A ___ of wolves hunted in the moonlight." Which noun completes the case?',
          options: [
            { text: 'pack (Collective noun for wolves)', isCorrect: true },
            { text: 'flock (Used for sheep or birds)', isCorrect: false },
            { text: 'swarm (Used for bees and insects)', isCorrect: false },
            { text: 'school (Used for fish)', isCorrect: false },
          ],
          explanation: 'A group of wolves or hunting dogs is correctly called a "pack".',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Identify the abstract noun denoting an emotional quality.', te: 'Identify the abstract noun denoting an emotional quality.' },
        data: {
          caseTitle: 'The Abstract Virtue Mystery',
          clue: 'Which of the words in the dossier represents an abstract noun that cannot be touched or seen?',
          options: [
            { text: 'Bravery (An inner virtue/quality)', isCorrect: true },
            { text: 'Magnifying glass (Physical object)', isCorrect: false },
            { text: 'Mahogany desk (Physical furniture)', isCorrect: false },
            { text: 'Detective hat (Physical clothing)', isCorrect: false },
          ],
          explanation: 'Abstract nouns refer to ideas, qualities, or conditions like bravery, honesty, and wisdom.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Choose the reflexive pronoun matching the plural subject.', te: 'Choose the reflexive pronoun matching the plural subject.' },
        data: {
          caseTitle: 'The Reflexive Pronoun Dilemma',
          clue: '"The clever detectives solved the baffling mystery by ___." Choose the correct pronoun:',
          options: [
            { text: 'themselves (Plural reflexive pronoun)', isCorrect: true },
            { text: 'theirselves (Grammatically incorrect form)', isCorrect: false },
            { text: 'himself (Singular masculine form)', isCorrect: false },
            { text: 'itself (Neuter singular form)', isCorrect: false },
          ],
          explanation: 'Plural third-person reflexive pronoun is "themselves". "Theirselves" is not a standard English word.',
        },
      },
    ],
  },

  'english-m2': {
    moduleId: 'english-m2',
    gameType: 'story-adventure',
    title: { en: 'Story Adventure 3D: A Different Kind of School', te: 'Story Adventure 3D: A Different Kind of School' },
    instructions: {
      en: 'Navigate your journey through Whispering Island by making empathetic narrative choices based on reading comprehension.',
      te: 'Navigate your journey through Whispering Island by making empathetic narrative choices based on reading comprehension.',
    },
    hint: {
      en: 'The story emphasizes empathy, understanding challenges faced by others, and thoughtful kindness.',
      te: 'The story emphasizes empathy, understanding challenges faced by others, and thoughtful kindness.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Empathy means putting yourself in another person’s shoes.', te: 'Empathy means putting yourself in another person’s shoes.' },
        data: {
          chapter: 'Chapter 1: The Blind Day Lesson',
          passage: 'During "blind day" at school, students wear blindfolds. What was the core purpose of this immersive activity?',
          choices: [
            { text: 'To experience genuine empathy for people with visual impairment', isCorrect: true },
            { text: 'To play an ordinary game of hide-and-seek on campus', isCorrect: false },
            { text: 'To test who could walk fastest without stumbling', isCorrect: false },
          ],
          lesson: 'The goal of Miss Beam’s school was to teach thoughtfulness, kindness, and genuine citizenship.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Helpers felt satisfaction in guiding and supporting their peers.', te: 'Helpers felt satisfaction in guiding and supporting their peers.' },
        data: {
          chapter: 'Chapter 2: The Compassionate Guide',
          passage: 'Why did the student helpers find guiding blindfolded classmates so deeply meaningful?',
          choices: [
            { text: 'It taught patience, mutual trust, and attentive responsibility', isCorrect: true },
            { text: 'It allowed them to skip classroom lectures entirely', isCorrect: false },
            { text: 'They were awarded prizes for rushing across the courtyard', isCorrect: false },
          ],
          lesson: 'Helping others cultivates sensitivity, patience, and altruistic responsibility.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The visitor left with a transformed understanding of education.', te: 'The visitor left with a transformed understanding of education.' },
        data: {
          chapter: 'Chapter 3: The Visitor’s Epiphany',
          passage: 'When the visitor prepared to depart the school, what profound change occurred in his perspective?',
          choices: [
            { text: 'He realized true education develops empathy and moral character beyond mere facts', isCorrect: true },
            { text: 'He decided children should only learn competitive test facts', isCorrect: false },
            { text: 'He thought blindfolds were too difficult for young learners', isCorrect: false },
          ],
          lesson: 'Real education builds kind, responsible citizens who care deeply about community welfare.',
        },
      },
    ],
  },

  'english-m3': {
    moduleId: 'english-m3',
    gameType: 'word-detective',
    title: { en: 'Word Detective 3D: Verbs & Tenses Investigation', te: 'Word Detective 3D: Verbs & Tenses Investigation' },
    instructions: {
      en: 'Track verb tenses and subject-verb agreement across the detective’s case files.',
      te: 'Track verb tenses and subject-verb agreement across the detective’s case files.',
    },
    hint: {
      en: 'Singular subjects take singular verbs (ends in -s in present tense).',
      te: 'Singular subjects take singular verbs (ends in -s in present tense).',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Singular subject "The detective" takes singular verb "examines".', te: 'Singular subject "The detective" takes singular verb "examines".' },
        data: {
          caseTitle: 'The Case of the Present Continuous Clue',
          clue: '"Right now, Inspector Byte ___ the encrypted holographic code." Choose the correct tense:',
          options: [
            { text: 'is examining (Present continuous tense)', isCorrect: true },
            { text: 'examined (Past simple tense)', isCorrect: false },
            { text: 'will examine (Future tense)', isCorrect: false },
            { text: 'have examined (Present perfect plural)', isCorrect: false },
          ],
          explanation: '"Right now" indicates an ongoing action happening at the moment of speaking (present continuous).',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Irregular past tense of "fly" is "flew".', te: 'Irregular past tense of "fly" is "flew".' },
        data: {
          caseTitle: 'The Irregular Verb Riddle',
          clue: '"The carrier pigeon ___ across the turbulent ocean yesterday." Which past form is correct?',
          options: [
            { text: 'flew (Irregular past tense of fly)', isCorrect: true },
            { text: 'flied (Non-standard regularized form)', isCorrect: false },
            { text: 'flown (Past participle form requiring auxiliary)', isCorrect: false },
            { text: 'flying (Present participle)', isCorrect: false },
          ],
          explanation: 'The past tense of the irregular verb "fly" is "flew". "Flown" requires an auxiliary verb (has flown).',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Either/or rule: verb agrees with the closer subject.', te: 'Either/or rule: verb agrees with the closer subject.' },
        data: {
          caseTitle: 'Subject-Verb Agreement Inquiry',
          clue: '"Neither the detective nor the forensic officers ___ able to unlock the door." Choose the agreeing verb:',
          options: [
            { text: 'were (Agrees with plural closer subject "officers")', isCorrect: true },
            { text: 'was (Singular form, does not agree with officers)', isCorrect: false },
            { text: 'is (Present singular form)', isCorrect: false },
            { text: 'be (Uninflected infinitive)', isCorrect: false },
          ],
          explanation: 'When subjects are joined by "neither... nor", the verb agrees with the nearer subject ("officers" -> were).',
        },
      },
    ],
  },

  'english-m4': {
    moduleId: 'english-m4',
    gameType: 'story-adventure',
    title: { en: 'Story Adventure 3D: Taro’s Reward & Filial Piety', te: 'Story Adventure 3D: Taro’s Reward & Filial Piety' },
    instructions: {
      en: 'Journey up the mountain trail with Taro, navigating moral decisions on devotion and hard work.',
      te: 'Journey up the mountain trail with Taro, navigating moral decisions on devotion and hard work.',
    },
    hint: {
      en: 'Taro’s unselfish desire to provide warm sake for his elderly father moved nature itself.',
      te: 'Taro’s unselfish desire to provide warm sake for his elderly father moved nature itself.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Taro chopped wood tirelessly each morning.', te: 'Taro chopped wood tirelessly each morning.' },
        data: {
          chapter: 'Chapter 1: The Woodcutter’s Wish',
          passage: 'Why did young Taro labor from early dawn cutting logs in the dense mountain forest?',
          choices: [
            { text: 'To earn money to buy his aged father nourishing warm sake', isCorrect: true },
            { text: 'To build a colossal mansion on the mountain peak', isCorrect: false },
            { text: 'To compete against the village lumberjacks', isCorrect: false },
          ],
          lesson: 'Taro was a thoughtful and loving son who prioritized his parents’ well-being above his own comfort.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The magical waterfall produced sake only for Taro.', te: 'The magical waterfall produced sake only for Taro.' },
        data: {
          chapter: 'Chapter 2: The Enchanted Waterfall',
          passage: 'When greedy villagers rushed to the waterfall with pitchers, why did they find only plain cold water?',
          choices: [
            { text: 'The magic favored only pure-hearted, filial devotion and rejected greed', isCorrect: true },
            { text: 'The waterfall had completely dried up overnight', isCorrect: false },
            { text: 'The villagers arrived at the wrong mountain spring', isCorrect: false },
          ],
          lesson: 'Nature and the gods rewarded sincere unselfish goodness, while greedy motives yielded nothing.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The Emperor of Japan rewarded Taro with gold.', te: 'The Emperor of Japan rewarded Taro with gold.' },
        data: {
          chapter: 'Chapter 3: The Imperial Honor',
          passage: 'Why did the Emperor reward Taro with twenty pieces of gold and name the fountain after him?',
          choices: [
            { text: 'To inspire all children throughout Japan to love and respect their parents', isCorrect: true },
            { text: 'To purchase the mountain forest for the royal army', isCorrect: false },
            { text: 'Because Taro won a national timber cutting tournament', isCorrect: false },
          ],
          lesson: 'Honoring parent devotion inspires an entire society towards empathy, gratitude, and moral excellence.',
        },
      },
    ],
  },

  'english-m5': {
    moduleId: 'english-m5',
    gameType: 'word-detective',
    title: { en: 'Word Detective 3D: Adjectives & Degrees of Comparison', te: 'Word Detective 3D: Adjectives & Degrees of Comparison' },
    instructions: {
      en: 'Evaluate comparative and superlative adjective degrees to decode evidence descriptors.',
      te: 'Evaluate comparative and superlative adjective degrees to decode evidence descriptors.',
    },
    hint: {
      en: 'Positive: smart; Comparative: smarter (2 items); Superlative: smartest (3+ items).',
      te: 'Positive: smart; Comparative: smarter (2 items); Superlative: smartest (3+ items).',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Comparing two detectives uses comparative degree (-er or more).', te: 'Comparing two detectives uses comparative degree (-er or more).' },
        data: {
          caseTitle: 'The Comparative Clue Analysis',
          clue: '"Inspector Byte is ___ than any other detective on the police squad." Choose the correct degree:',
          options: [
            { text: 'more observant (Comparative for three-syllable adjective)', isCorrect: true },
            { text: 'observanter (Incorrect suffix addition)', isCorrect: false },
            { text: 'most observant (Superlative form)', isCorrect: false },
            { text: 'observant (Positive base form)', isCorrect: false },
          ],
          explanation: 'Adjectives with three or more syllables form the comparative with "more": more observant.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Irregular degrees: good -> better -> best.', te: 'Irregular degrees: good -> better -> best.' },
        data: {
          caseTitle: 'The Irregular Adjective Case',
          clue: '"This fingerprint magnifying tool is good, but the optical laser is ___." Choose the comparative:',
          options: [
            { text: 'better (Irregular comparative of good)', isCorrect: true },
            { text: 'gooder (Grammatically incorrect form)', isCorrect: false },
            { text: 'best (Superlative requiring "the")', isCorrect: false },
            { text: 'more good (Non-standard English)', isCorrect: false },
          ],
          explanation: '"Good" is an irregular adjective: good (positive), better (comparative), best (superlative).',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Superlative of "bad" is "worst".', te: 'Superlative of "bad" is "worst".' },
        data: {
          caseTitle: 'The Ultimate Degree Puzzle',
          clue: '"Of all five cyber security breaches, yesterday’s virus attack was the ___." Choose the superlative:',
          options: [
            { text: 'worst (Superlative degree of bad)', isCorrect: true },
            { text: 'baddest (Colloquial non-standard form)', isCorrect: false },
            { text: 'worse (Comparative degree used for two items)', isCorrect: false },
            { text: 'more bad (Incorrect comparative)', isCorrect: false },
          ],
          explanation: '"Bad" is an irregular adjective: bad (positive), worse (comparative), worst (superlative).',
        },
      },
    ],
  },

  'english-m6': {
    moduleId: 'english-m6',
    gameType: 'story-adventure',
    title: { en: 'Story Adventure 3D: Who Did Patrick’s Homework?', te: 'Story Adventure 3D: Who Did Patrick’s Homework?' },
    instructions: {
      en: 'Explore Patrick’s magical study room to understand how genuine self-effort and curiosity transform learning.',
      te: 'Explore Patrick’s magical study room to understand how genuine self-effort and curiosity transform learning.',
    },
    hint: {
      en: 'While Patrick believed the elf did his homework, Patrick himself researched every single question!',
      te: 'While Patrick believed the elf did his homework, Patrick himself researched every single question!',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Patrick loved sports but avoided studying.', te: 'Patrick loved sports but avoided studying.' },
        data: {
          chapter: 'Chapter 1: The Reluctant Student',
          passage: 'Why did Patrick consider homework utterly boring before his encounter with the elf?',
          choices: [
            { text: 'He preferred playing baseball, basketball, and Nintendo all day', isCorrect: true },
            { text: 'He had already mastered every textbook from cover to cover', isCorrect: false },
            { text: 'His school never assigned any homework tasks', isCorrect: false },
          ],
          lesson: 'Procrastination makes learning feel like a chore, but active curiosity unlocks real mastery.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The elf needed constant guidance on human knowledge.', te: 'The elf needed constant guidance on human knowledge.' },
        data: {
          chapter: 'Chapter 2: The Helpless Little Elf',
          passage: 'Whenever the tiny elf opened Patrick’s history and math assignments, what happened?',
          choices: [
            { text: 'The elf shrieked for help, forcing Patrick to read dictionaries and calculate sums', isCorrect: true },
            { text: 'The elf solved every mathematical equation effortlessly in seconds', isCorrect: false },
            { text: 'The elf wrote answers in an incomprehensible fairy script', isCorrect: false },
          ],
          lesson: 'By searching words in the dictionary and guiding the elf, Patrick was actually doing all the intellectual work.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'The secret twist: Patrick taught himself.', te: 'The secret twist: Patrick taught himself.' },
        data: {
          chapter: 'Chapter 3: The True Secret of Success',
          passage: 'Who really earned all the straight "A" grades on Patrick’s final report card?',
          choices: [
            { text: 'Patrick himself, through his own dedicated reading, practice, and hard work', isCorrect: true },
            { text: 'The little elf who possessed magical spellcasting powers', isCorrect: false },
            { text: 'Patrick’s classmates who shared their homework notebooks', isCorrect: false },
          ],
          lesson: 'There is no magic substitute for personal effort. Dedication and self-reliance produce genuine success.',
        },
      },
    ],
  },

  'english-m7': {
    moduleId: 'english-m7',
    gameType: 'word-detective',
    title: { en: 'Word Detective 3D: Prepositions & Conjunctions Clues', te: 'Word Detective 3D: Prepositions & Conjunctions Clues' },
    instructions: {
      en: 'Examine spatial prepositions and coordinating conjunctions connecting evidence dossiers.',
      te: 'Examine spatial prepositions and coordinating conjunctions connecting evidence dossiers.',
    },
    hint: {
      en: 'Prepositions show position, direction, or time; conjunctions connect clauses or sentences.',
      te: 'Prepositions show position, direction, or time; conjunctions connect clauses or sentences.',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'A dossier positioned beneath the lamp uses "under".', te: 'A dossier positioned beneath the lamp uses "under".' },
        data: {
          caseTitle: 'The Spatial Preposition File',
          clue: '"The secret cipher key was discovered ___ the heavy oak desk." Choose the correct preposition:',
          options: [
            { text: 'under (Showing spatial position beneath an object)', isCorrect: true },
            { text: 'between (Requires two distinct reference points)', isCorrect: false },
            { text: 'among (Used for three or more surrounding items)', isCorrect: false },
            { text: 'off (Indicating separation or disconnection)', isCorrect: false },
          ],
          explanation: '"Under" correctly indicates a location beneath a singular piece of furniture.',
        },
      },
      {
        level: 'medium',
        hint: { en: '"Although" introduces an unexpected contrast between two clauses.', te: '"Although" introduces an unexpected contrast between two clues.' },
        data: {
          caseTitle: 'The Contrast Conjunction Mystery',
          clue: '"___ the storm cut the electric power, the detectives continued analyzing fingerprints by candlelight." Choose the conjunction:',
          options: [
            { text: 'Although (Subordinating conjunction showing contrast)', isCorrect: true },
            { text: 'Because (Conjunction indicating direct cause)', isCorrect: false },
            { text: 'Unless (Conjunction expressing a conditional exception)', isCorrect: false },
            { text: 'So that (Conjunction expressing intended purpose)', isCorrect: false },
          ],
          explanation: '"Although" correctly establishes the contrast between the power outage and their continuous work.',
        },
      },
      {
        level: 'hard',
        hint: { en: '"Between" is used for two distinct entities; "among" is for distributed groups of three or more.', te: '"Between" is used for two distinct entities; "among" is for distributed groups of three or more.' },
        data: {
          caseTitle: 'Between vs Among Precision',
          clue: '"The recovered gold treasure was divided equally ___ the three honest rescue climbers." Choose the precise word:',
          options: [
            { text: 'among (Used for distribution among three or more entities)', isCorrect: true },
            { text: 'between (Used strictly when referencing two entities)', isCorrect: false },
            { text: 'amidst (Refers to being surrounded by a condition or clutter)', isCorrect: false },
            { text: 'within (Refers to interior boundaries)', isCorrect: false },
          ],
          explanation: '"Among" is required when distributing or distinguishing items among three or more parties.',
        },
      },
    ],
  },

  'english-m8': {
    moduleId: 'english-m8',
    gameType: 'story-adventure',
    title: { en: 'Story Adventure 3D: The Kite & The Wind', te: 'Story Adventure 3D: The Kite & The Wind' },
    instructions: {
      en: 'Follow the flight of a vibrant kite soaring into the azure sky, navigating poetic imagery and literary devices.',
      te: 'Follow the flight of a vibrant kite soaring into the azure sky, navigating poetic imagery and literary devices.',
    },
    hint: {
      en: 'The poem by Harry Behn captures kinetic joy, simile, and the fragility of a trapped kite.',
      te: 'The poem by Harry Behn captures kinetic joy, simile, and the fragility of a trapped kite.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'A new kite snaps its tail like a diving ship.', te: 'A new kite snaps its tail like a diving ship.' },
        data: {
          chapter: 'Chapter 1: The Maiden Flight',
          passage: '"How bright on the blue is a kite when it’s new!" What poetic simile does the poet use to describe its flight?',
          choices: [
            { text: 'It soars like a ship with only a sail riding ocean waves', isCorrect: true },
            { text: 'It zooms like a roaring jet engine through clouds', isCorrect: false },
            { text: 'It falls like a stone straight into the river', isCorrect: false },
          ],
          lesson: 'The poet compares the majestic dipping and soaring kite to a sailing vessel riding sea crests.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'When wind slackens, the flyer reels back the string.', te: 'When wind slackens, the flyer reels back the string.' },
        data: {
          chapter: 'Chapter 2: The Slackening Breeze',
          passage: 'What must the kite flyer do when the mountain wind suddenly pauses and falls quiet?',
          choices: [
            { text: 'Wind the string back until a new breeze blows to lift its wings', isCorrect: true },
            { text: 'Cut the string and abandon the kite to the forest', isCorrect: false },
            { text: 'Throw heavy stones upwards into the sky', isCorrect: false },
          ],
          lesson: 'Patience and attentiveness to changing winds are essential to keep dreams and kites aloft.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'A ragged thing trapped in tree branches.', te: 'A ragged thing trapped in tree branches.' },
        data: {
          chapter: 'Chapter 3: The Tangled Tree Top',
          passage: 'What turns the beautiful, bright soaring kite into a "ragged thing" at the end of the poem?',
          choices: [
            { text: 'Getting ensnared and torn in the sharp branches of a tall tree', isCorrect: true },
            { text: 'Being soaked by gentle tropical raindrops', isCorrect: false },
            { text: 'Flying too close to the warm afternoon sunshine', isCorrect: false },
          ],
          lesson: 'Careful steering avoids entanglements that can tear delicate beauty into tatters.',
        },
      },
    ],
  },

  'english-m9': {
    moduleId: 'english-m9',
    gameType: 'word-detective',
    title: { en: 'Word Detective 3D: Active & Passive Voice Code', te: 'Word Detective 3D: Active & Passive Voice Code' },
    instructions: {
      en: 'Distinguish whether the grammatical subject performs or receives the action in forensic statements.',
      te: 'Distinguish whether the grammatical subject performs or receives the action in forensic statements.',
    },
    hint: {
      en: 'Active: Subject does the action; Passive: Subject receives the action (Object + was/were + V3).',
      te: 'Active: Subject does the action; Passive: Subject receives the action (Object + was/were + V3).',
    },
    defaultTimerSeconds: 180,
    levels: [
      {
        level: 'easy',
        hint: { en: 'The detective (subject) actively found the clue.', te: 'The detective (subject) actively found the clue.' },
        data: {
          caseTitle: 'The Active Agent Investigation',
          clue: '"Inspector Byte discovered the hidden encrypted ledger." Which voice is this sentence written in?',
          options: [
            { text: 'Active Voice (The subject performs the verb action)', isCorrect: true },
            { text: 'Passive Voice (The subject receives the verb action)', isCorrect: false },
            { text: 'Imperative Voice (A direct command or request)', isCorrect: false },
            { text: 'Subjunctive Voice (A hypothetical condition)', isCorrect: false },
          ],
          explanation: 'The subject "Inspector Byte" directly performs the action "discovered".',
        },
      },
      {
        level: 'medium',
        hint: { en: 'Convert active to passive: "The ledger was discovered by Inspector Byte".', te: 'Convert active to passive: "The ledger was discovered by Inspector Byte".' },
        data: {
          caseTitle: 'Voice Transformation Protocol',
          clue: 'Transform "Forensic scientists analyzed the rare chemical residue" into correct passive voice:',
          options: [
            { text: 'The rare chemical residue was analyzed by forensic scientists.', isCorrect: true },
            { text: 'The rare chemical residue has been analyzing forensic scientists.', isCorrect: false },
            { text: 'Forensic scientists were analyzed by the rare chemical residue.', isCorrect: false },
            { text: 'The rare chemical residue is analyzing scientists.', isCorrect: false },
          ],
          explanation: 'In past simple passive: Object + was/were + past participle (analyzed) + by + agent.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'Modal verbs in passive: modal + be + V3.', te: 'Modal verbs in passive: modal + be + V3.' },
        data: {
          caseTitle: 'Modal Passive Cryptogram',
          clue: 'Transform "The security guards must lock the archives at sunset" into passive voice:',
          options: [
            { text: 'The archives must be locked by the security guards at sunset.', isCorrect: true },
            { text: 'The archives must lock the security guards at sunset.', isCorrect: false },
            { text: 'The archives must have locked security guards at sunset.', isCorrect: false },
            { text: 'Security guards must be lock the archives.', isCorrect: false },
          ],
          explanation: 'Modal passive structure is: Object + modal (must) + be + past participle (locked) + by agent.',
        },
      },
    ],
  },

  'english-m10': {
    moduleId: 'english-m10',
    gameType: 'story-adventure',
    title: { en: 'Story Adventure 3D: Fair Play & Integrity', te: 'Story Adventure 3D: Fair Play & Integrity' },
    instructions: {
      en: 'Participate in the village Panchayat meeting, resolving ethical dilemmas with justice and impartial honesty.',
      te: 'Participate in the village Panchayat meeting, resolving ethical dilemmas with justice and impartial honesty.',
    },
    hint: {
      en: 'Premchand’s story teaches that the voice of the Panch is the voice of truth, above personal friendship or rivalry.',
      te: 'Premchand’s story teaches that the voice of the Panch is the voice of truth, above personal friendship or rivalry.',
    },
    defaultTimerSeconds: 240,
    levels: [
      {
        level: 'easy',
        hint: { en: 'Jumman and Algu were childhood best friends.', te: 'Jumman and Algu were childhood best friends.' },
        data: {
          chapter: 'Chapter 1: The Bond of Friendship',
          passage: 'Why was the bond between Jumman Sheikh and Algu Chowdhry renowned throughout the district?',
          choices: [
            { text: 'They shared deep mutual trust and managed each other’s households in times of absence', isCorrect: true },
            { text: 'They were the wealthiest rival merchants in the regional bazaar', isCorrect: false },
            { text: 'They won every bullock cart racing trophy together', isCorrect: false },
          ],
          lesson: 'Loyal friendship is a cherished human blessing built on dependable trust and reciprocal support.',
        },
      },
      {
        level: 'medium',
        hint: { en: 'The Panch has no friend and no enemy, only justice.', te: 'The Panch has no friend and no enemy, only justice.' },
        data: {
          chapter: 'Chapter 2: The Sacred Seat of Justice',
          passage: 'When Algu was appointed Head Panch to judge Jumman’s elderly aunt’s grievance, what guided his verdict?',
          choices: [
            { text: 'Impartial justice and moral truth, ruling that Jumman must provide a monthly allowance', isCorrect: true },
            { text: 'Favoring his best friend Jumman regardless of the aunt’s mistreatment', isCorrect: false },
            { text: 'Refusing to listen to the testimony and walking out of the village assembly', isCorrect: false },
          ],
          lesson: 'The responsibilities of judicial authority demand absolute integrity, transcending personal bias or friendship.',
        },
      },
      {
        level: 'hard',
        hint: { en: 'When Jumman later sat as Panch, he realized justice is divine.', te: 'When Jumman later sat as Panch, he realized justice is divine.' },
        data: {
          chapter: 'Chapter 3: The Reconciliation of Truth',
          passage: 'When Jumman was later chosen as Panch in Algu’s dispute with Samjhu Sahu, what realization struck him?',
          choices: [
            { text: 'He realized that a judge sits in the seat of God where only truth and fair play can prevail', isCorrect: true },
            { text: 'He seized the chance to exact bitter personal vengeance on Algu', isCorrect: false },
            { text: 'He imposed heavy fines on both parties out of spite', isCorrect: false },
          ],
          lesson: 'Justice is sacred. True friends embrace justice because integrity strengthens lasting honor and harmony.',
        },
      },
    ],
  },
};
