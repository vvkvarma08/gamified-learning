import { getVideoOverride } from './video-overrides';

export type Lang = 'en';
export type Grade = 5 | 6 | 7;

export type GameType =
  | 'match-pairs'
  | 'memory-flip'
  | 'sort-bins'
  | 'order-it'
  | 'letter-builder'
  | 'balance-scale'
  | 'label-picture'
  | 'true-false-runner'
  | 'mystery-detective'
  | 'sentence-maker'
  | 'block-puzzle'
  | 'projectile'
  | 'number-escape'
  | 'body-explorer'
  | 'space-mission'
  | 'word-detective'
  | 'story-adventure'
  | 'civilization-builder'
  | 'world-explorer'
  | 'coding-robot'
  | 'circuit-master';

export type ModuleDef = {
  id: string;
  order: number;
  grade?: Grade | number;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  concepts: string[];
  emoji?: string;
  gameType?: GameType | string;
  gameDataPath?: string;
  videos: Record<Lang, string>;
  duration: string;
  resourceTitle: Record<Lang, string>;
};

export type BuddyCharacter = {
  name: Record<Lang, string>;
  species: string;
  greeting: Record<Lang, string>;
  color: string;
  avatarSvg: string;
};

export type Course = {
  id: string;
  subjectKey: 'maths' | 'science' | 'english' | 'social' | 'computers';
  grade: Grade;
  title: Record<Lang, string>;
  category: string;
  description: Record<Lang, string>;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: string;
  buddy: BuddyCharacter;
  compilerLanguage?: 'python' | 'javascript' | 'sql';
  modules: ModuleDef[];
};

export const UI_LABELS = {
  lecture: { en: 'Watch & Learn' },
  description: { en: 'Read Story & Notes' },
  game: { en: 'Play Garden Game' },
  assignment: { en: 'Practice Task' },
  test: { en: 'Bloom Quiz' },
  startLearning: { en: 'Start Growing' },
  startTest: { en: 'Bloom this Plant' },
  showAnswer: { en: 'Show Helpful Clue' },
  hideAnswer: { en: 'Hide Clue' },
  easy: { en: 'Gentle Sprout' },
  intermediate: { en: 'Growing Green' },
  difficult: { en: 'Golden Flower' },
  locked: { en: 'Sleeping Seed' },
  available: { en: 'Ready to Water' },
  passed: { en: 'Bloomed!' },
  bestScore: { en: 'Highest Stars' },
  continueLearning: { en: 'Keep Growing' },
  retakeTest: { en: 'Water Again' },
  todaysPlan: { en: "Today's Garden Adventure" },
  recommended: { en: 'Your Next Discovery' },
  masteryReport: { en: 'My Garden Growth' },
  generateRoadmap: { en: 'Plan Next 3 Days' },
  moduleLockedNotice: {
    en: 'This plant is sleeping. Water and bloom the previous plant to wake it up!',
  },
} as const;

function makeDefaultVideo(subjectName: string, moduleTitle: string, _lang: Lang = 'en'): string {
  const q = subjectName + ' ' + moduleTitle + ' for kids class 6';
  return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q.trim());
}

export function getModuleVideo(course: Course, mod: ModuleDef, lang: Lang = 'en'): string {
  const override = getVideoOverride(mod.id, lang);
  if (override && !override.includes('0k1W6K6_kS0')) return override;
  const modVid = mod.videos?.[lang] || mod.videos?.en;
  if (modVid && !modVid.includes('0k1W6K6_kS0')) return modVid;
  return makeDefaultVideo(course.title.en, mod.title.en, lang);
}

export const BUDDIES: Record<Course['subjectKey'], BuddyCharacter> = {
  maths: {
    name: { en: 'Numi the Owl' },
    species: 'Owl',
    greeting: {
      en: 'Hoo hoo! Numbers are like magical puzzle pieces. Let us count the stars!',
    },
    color: '#f97316',
    avatarSvg: '🦉',
  },
  science: {
    name: { en: 'Sparky the Squirrel' },
    species: 'Squirrel',
    greeting: {
      en: 'Chirp! Look closely at leaves and stones. Nature is full of wonders!',
    },
    color: '#10b981',
    avatarSvg: '🐿️',
  },
  english: {
    name: { en: 'Pip the Parrot' },
    species: 'Parrot',
    greeting: {
      en: 'Squawk! Every word is a feather that helps our stories fly high!',
    },
    color: '#06b6d4',
    avatarSvg: '🦜',
  },
  social: {
    name: { en: 'Tara the Turtle' },
    species: 'Turtle',
    greeting: {
      en: 'Slow and steady! Let us travel across great oceans, maps, and ancient cities!',
    },
    color: '#8b5cf6',
    avatarSvg: '🐢',
  },
  computers: {
    name: { en: 'Byte the Robot' },
    species: 'Robot',
    greeting: {
      en: 'Beep boop! Computers are friendly thinking machines. Let us build digital dreams!',
    },
    color: '#3b82f6',
    avatarSvg: '🤖',
  },
};

const mathsClass6Modules = [
    {
        id: 'maths-m1',
        order: 1,
        grade: 6,
        emoji: '🔢',
        title: { en: 'Knowing Our Numbers' },
        description: { en: 'Compare large numbers, learn place values in Indian and International systems, and explore roman numerals used on clocks and book chapters.' },
        concepts: [
            'Place Value & Face Value',
            'Comparing Numbers',
            'Indian & International Systems',
            'Estimation & Rounding',
            'Roman Numerals'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'maths/maths-m1',
        duration: '15 min',
        resourceTitle: { en: 'Knowing Our Numbers Guide' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m2',
        order: 2,
        grade: 6,
        emoji: '🟢',
        title: { en: 'Whole Numbers' },
        description: { en: 'Discover how whole numbers start with zero and march on forever. Hop along the number line to add and multiply like a grasshopper!' },
        concepts: [
            'Predecessor & Successor',
            'The Number Line',
            'Addition on Number Line',
            'Properties of Whole Numbers',
            'Patterns in Numbers'
        ],
        gameType: 'order-it',
        gameDataPath: 'maths/maths-m2',
        duration: '15 min',
        resourceTitle: { en: 'Whole Numbers & Number Line' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m3',
        order: 3,
        grade: 6,
        emoji: '🧩',
        title: { en: 'Playing with Numbers: Factors & Multiples' },
        description: { en: 'Become a number detective! Find factors, leap through multiples, test for divisibility without long division, and calculate HCF and LCM.' },
        concepts: [
            'Factors & Multiples',
            'Prime & Composite Numbers',
            'Divisibility Tests',
            'Prime Factorisation',
            'HCF and LCM'
        ],
        gameType: 'sort-bins',
        gameDataPath: 'maths/maths-m3',
        duration: '18 min',
        resourceTitle: { en: 'Factors and Multiples Explorer' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m4',
        order: 4,
        grade: 6,
        emoji: '📐',
        title: { en: 'Basic Geometrical Ideas' },
        description: { en: 'From the sharp tip of a pencil point to endless rays of sunshine, explore lines, segments, angles, triangles, and smooth closed curves.' },
        concepts: [
            'Point, Line & Ray',
            'Line Segment',
            'Intersecting & Parallel Lines',
            'Curves & Polygons',
            'Angles & Triangles'
        ],
        gameType: 'label-picture',
        gameDataPath: 'maths/maths-m4',
        duration: '16 min',
        resourceTitle: { en: 'Geometry Foundations' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m5',
        order: 5,
        grade: 6,
        emoji: '🔺',
        title: { en: 'Understanding Elementary Shapes' },
        description: { en: 'Measure angles with a protractor, discover acute, right, and obtuse turns, and see how prisms, pyramids, and cubes build our world.' },
        concepts: [
            'Measuring Line Segments',
            'Types of Angles',
            'Perpendicular Lines',
            'Classification of Triangles',
            '3D Solid Shapes'
        ],
        gameType: 'memory-flip',
        gameDataPath: 'maths/maths-m5',
        duration: '16 min',
        resourceTitle: { en: 'Elementary Shapes Explorer' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m6',
        order: 6,
        grade: 6,
        emoji: '⚖️',
        title: { en: 'Integers: Below and Above Zero' },
        description: { en: 'Dive below freezing cold temperatures and deep sea levels with negative numbers! Balance debts and savings using friendly integer counters.' },
        concepts: [
            'Positive & Negative Numbers',
            'Integers on Number Line',
            'Ordering Integers',
            'Addition of Integers',
            'Subtraction of Integers'
        ],
        gameType: 'sort-bins',
        gameDataPath: 'maths/maths-m6',
        duration: '18 min',
        resourceTitle: { en: 'Integers and Balances' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m7',
        order: 7,
        grade: 6,
        emoji: '🍕',
        title: { en: 'Fractions: Sharing the Whole' },
        description: { en: 'Slicing a sweet dosa or watermelon into equal shares! Master proper fractions, improper fractions, mixed numbers, and simplifying like a pro.' },
        concepts: [
            'Fraction of a Whole',
            'Proper & Improper Fractions',
            'Mixed Fractions',
            'Equivalent Fractions',
            'Adding Like Fractions'
        ],
        gameType: 'balance-scale',
        gameDataPath: 'maths/maths-m7',
        duration: '17 min',
        resourceTitle: { en: 'Fractions Discovery' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m8',
        order: 8,
        grade: 6,
        emoji: '🪙',
        title: { en: 'Decimals: Tenths and Hundredths' },
        description: { en: 'Count rupees and paise, measure centimeters into millimeters, and see how decimal dots help us be super precise with money and lengths.' },
        concepts: [
            'Tenths and Hundredths',
            'Decimals on Number Line',
            'Decimals in Money & Length',
            'Comparing Decimals',
            'Adding & Subtracting Decimals'
        ],
        gameType: 'order-it',
        gameDataPath: 'maths/maths-m8',
        duration: '16 min',
        resourceTitle: { en: 'Decimals in Daily Life' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m9',
        order: 9,
        grade: 6,
        emoji: '📊',
        title: { en: 'Data Handling: Charts & Tally Marks' },
        description: { en: 'Organize favorite fruits and sports scores! Use tally marks, draw colorful pictographs, and read bar graphs like a data scientist.' },
        concepts: [
            'Collecting Data',
            'Tally Marks Tables',
            'Pictographs',
            'Drawing Bar Graphs',
            'Interpreting Charts'
        ],
        gameType: 'mystery-detective',
        gameDataPath: 'maths/maths-m9',
        duration: '15 min',
        resourceTitle: { en: 'Data Handling Explorer' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'maths-m10',
        order: 10,
        grade: 6,
        emoji: '🏰',
        title: { en: 'Mensuration: Perimeter and Area' },
        description: { en: 'How much wire fences a cricket pitch? How many floor tiles cover your bedroom? Calculate the perimeter and area of squares and rectangles.' },
        concepts: [
            'Perimeter of Polygons',
            'Perimeter of Rectangle & Square',
            'Concept of Area',
            'Area of a Rectangle',
            'Area of a Square'
        ],
        gameType: 'block-puzzle',
        gameDataPath: 'maths/maths-m10',
        duration: '18 min',
        resourceTitle: { en: 'Perimeter and Area Lab' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    }
];

const scienceClass6Modules = [
    {
        id: 'science-m1',
        order: 1,
        grade: 6,
        emoji: '🥗',
        title: { en: 'Food: Where Does It Come From?' },
        description: { en: 'Trace the tasty food on your plate back to plant roots, seeds, stems, and animal sources. Discover herbivores, carnivores, and omnivores.' },
        concepts: [
            'Food Variety & Ingredients',
            'Plant Parts as Food',
            'Animal Products as Food',
            'What Do Animals Eat?',
            'Herbivore, Carnivore, Omnivore'
        ],
        gameType: 'sort-bins',
        gameDataPath: 'science/science-m1',
        duration: '15 min',
        resourceTitle: { en: 'Food Sources Field Guide' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m2',
        order: 2,
        grade: 6,
        emoji: '🍎',
        title: { en: 'Components of Food: Nutrients & Health' },
        description: { en: 'Learn how carbohydrates give you running power, proteins build muscles, and vitamins protect you from bugs. Test for starch with iodine drops!' },
        concepts: [
            'Carbohydrates & Energy',
            'Proteins & Body Building',
            'Fats, Vitamins & Minerals',
            'Balanced Diet',
            'Deficiency Diseases'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'science/science-m2',
        duration: '16 min',
        resourceTitle: { en: 'Nutrition & Balanced Diet' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m3',
        order: 3,
        grade: 6,
        emoji: '🧵',
        title: { en: 'Fibre to Fabric: The Story of Clothes' },
        description: { en: 'Follow fluffy cotton bolls in the field as they are ginned, spun into smooth yarn on a charkha, and woven into cozy shirts and colourful sarees.' },
        concepts: [
            'Natural vs Synthetic Fibres',
            'Cotton & Jute Plants',
            'Ginning & Spinning Yarn',
            'Weaving and Knitting',
            'History of Clothing'
        ],
        gameType: 'order-it',
        gameDataPath: 'science/science-m3',
        duration: '15 min',
        resourceTitle: { en: 'Fibre to Fabric Journey' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m4',
        order: 4,
        grade: 6,
        emoji: '📦',
        title: { en: 'Sorting Materials into Groups' },
        description: { en: 'Why is a tumbler made of glass and not cloth? Group objects by hardness, shine, whether they float in a puddle, and transparency.' },
        concepts: [
            'Appearance & Lustre',
            'Hardness & Softness',
            'Soluble vs Insoluble',
            'Float or Sink in Water',
            'Transparency (Opaque, Translucent)'
        ],
        gameType: 'sort-bins',
        gameDataPath: 'science/science-m4',
        duration: '15 min',
        resourceTitle: { en: 'Materials Science Lab' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m5',
        order: 5,
        grade: 6,
        emoji: '🧪',
        title: { en: 'Separation of Substances' },
        description: { en: 'Winnow wheat chaff in the morning breeze, filter clear tea through a strainer, and evaporate seawater under the hot sun to collect pure salt crystals.' },
        concepts: [
            'Handpicking & Threshing',
            'Winnowing & Sieving',
            'Sedimentation & Decantation',
            'Filtration',
            'Evaporation & Condensation'
        ],
        gameType: 'mystery-detective',
        gameDataPath: 'science/science-m5',
        duration: '16 min',
        resourceTitle: { en: 'Separation Methods Lab' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m6',
        order: 6,
        grade: 6,
        emoji: '🔄',
        title: { en: 'Changes Around Us: Reversible or Not?' },
        description: { en: 'Melting ice cream can be refrozen, but baking a cake cannot be undone! Distinguish between physical changes and permanent transformations.' },
        concepts: [
            'Reversible Changes',
            'Irreversible Changes',
            'Expansion by Heating',
            'Melting vs Burning',
            'Chemical Transformations'
        ],
        gameType: 'true-false-runner',
        gameDataPath: 'science/science-m6',
        duration: '15 min',
        resourceTitle: { en: 'Changes in Nature' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m7',
        order: 7,
        grade: 6,
        emoji: '🌿',
        title: { en: 'Getting to Know Plants' },
        description: { en: 'Discover herbs, shrubs, and mighty banyan trees! Observe leaf veins, watch water travel up celery stalks, and open a hibiscus flower to see its stamens.' },
        concepts: [
            'Herbs, Shrubs and Trees',
            'Roots: Taproot vs Fibrous',
            'Stem & Water Conduction',
            'Leaf Venation & Transpiration',
            'Parts of a Flower'
        ],
        gameType: 'label-picture',
        gameDataPath: 'science/science-m7',
        duration: '18 min',
        resourceTitle: { en: 'Botanical Garden Guide' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m8',
        order: 8,
        grade: 6,
        emoji: '🦴',
        title: { en: 'Body Movements and Bones' },
        description: { en: 'How do you bowl a cricket ball or bend your elbow? Explore your skeleton, ball-and-socket joints, cartilage, and how earthworms glide smoothly.' },
        concepts: [
            'Human Skeleton & Rib Cage',
            'Ball-and-Socket Joint',
            'Hinge and Pivotal Joints',
            'Cartilage and Muscles',
            'Gait of Animals (Earthworm, Bird)'
        ],
        gameType: 'memory-flip',
        gameDataPath: 'science/science-m8',
        duration: '16 min',
        resourceTitle: { en: 'Bones and Joints Explorer' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m9',
        order: 9,
        grade: 6,
        emoji: '🐫',
        title: { en: 'The Living Organisms & Their Surroundings' },
        description: { en: 'How do camels survive without water in Rajasthan, while fishes breathe through gills in the ocean? Discover amazing habitats and adaptations.' },
        concepts: [
            'Habitat & Adaptation',
            'Terrestrial Habitats (Desert, Mountain)',
            'Aquatic Habitats (Pond, Ocean)',
            'Biotic & Abiotic Components',
            'Characteristics of Living Things'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'science/science-m9',
        duration: '17 min',
        resourceTitle: { en: 'Habitats of the Earth' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'science-m10',
        order: 10,
        grade: 6,
        emoji: '🔦',
        title: { en: 'Light, Shadows and Reflections' },
        description: { en: 'Play hand shadow puppets against the wall! Build a simple pinhole camera from shoe boxes and discover how shiny mirrors bounce beams of light.' },
        concepts: [
            'Luminous & Non-luminous Objects',
            'Transparent, Translucent, Opaque',
            'How Shadows are Formed',
            'Pinhole Camera',
            'Mirrors & Reflection'
        ],
        gameType: 'balance-scale',
        gameDataPath: 'science/science-m10',
        duration: '16 min',
        resourceTitle: { en: 'Light and Optics Studio' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    }
];

const englishClass6Modules = [
    {
        id: 'english-m1',
        order: 1,
        grade: 6,
        emoji: '🧙',
        title: {
            en: "Who Did Patrick's Homework?",
        },
        description: { en: 'Patrick hated homework until a mysterious tiny elf appeared! Discover how self-help and curiosity turn regular kids into reading superstars.' },
        concepts: [
            'Story Reading & Comprehension',
            'Self-help and Responsibility',
            'New Vocabulary & Idioms',
            'Sentence Structure',
            'Rhyming Words'
        ],
        gameType: 'mystery-detective',
        gameDataPath: 'english/english-m1',
        duration: '15 min',
        resourceTitle: { en: 'Patrick Story Reader' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m2',
        order: 2,
        grade: 6,
        emoji: '🏷️',
        title: { en: 'Nouns & Pronouns: Naming Our World' },
        description: { en: 'Sort names of playful puppies, grand palaces, and clever ideas into proper, common, and collective nouns, then swap them neatly with pronouns.' },
        concepts: [
            'Proper and Common Nouns',
            'Collective & Abstract Nouns',
            'Singular and Plural Rules',
            'Personal Pronouns',
            'Possessive Pronouns'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'english/english-m2',
        duration: '15 min',
        resourceTitle: { en: 'Grammar Garden: Nouns' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m3',
        order: 3,
        grade: 6,
        emoji: '🐕',
        title: { en: 'How the Dog Found Himself a Master' },
        description: { en: 'Long ago, dogs were their own masters! Follow one curious dog as he searched for the strongest creature on earth, from wolves to lions and man.' },
        concepts: [
            'Folk Tale Structure',
            'Character Motives',
            'Chronological Sequencing',
            'Synonyms and Antonyms',
            'Story Narration'
        ],
        gameType: 'letter-builder',
        gameDataPath: 'english/english-m3',
        duration: '15 min',
        resourceTitle: { en: 'How the Dog Found a Master' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m4',
        order: 4,
        grade: 6,
        emoji: '🏃',
        title: { en: 'Verbs: Action Words and Tenses' },
        description: { en: 'Run, jump, laugh, and sparkle! Discover helping verbs, master present, past, and future tenses, and keep subjects and verbs in joyful agreement.' },
        concepts: [
            'Action Verbs vs State Verbs',
            'Helping Verbs (is, was, has)',
            'Simple Present & Past Tense',
            'Subject-Verb Agreement',
            'Irregular Verb Forms'
        ],
        gameType: 'memory-flip',
        gameDataPath: 'english/english-m4',
        duration: '16 min',
        resourceTitle: { en: 'Verb Power Practice' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m5',
        order: 5,
        grade: 6,
        emoji: '🍵',
        title: {
            en: "Taro's Reward: Kindness and Honor",
        },
        description: { en: 'A dutiful Japanese woodcutter works tirelessly to warm his frail parents with comforting sake, leading to a magical waterfall reward.' },
        concepts: [
            'Themes of Filial Piety',
            'Moral Choices',
            'Fact vs Fairy Tale Magic',
            'Contextual Word Clues',
            'Expressing Appreciation'
        ],
        gameType: 'sentence-maker',
        gameDataPath: 'english/english-m5',
        duration: '15 min',
        resourceTitle: { en: 'Taros Reward Reader' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m6',
        order: 6,
        grade: 6,
        emoji: '🎨',
        title: { en: 'Adjectives: Painting with Words' },
        description: { en: 'Turn a plain house into a grand, glowing castle! Use comparative and superlative adjectives like tall, taller, tallest to compare wonders.' },
        concepts: [
            'Adjectives of Quality & Quantity',
            'Demonstrative Adjectives',
            'Degrees of Comparison',
            'Forming Opposites with Prefixes',
            'Descriptive Paragraph Writing'
        ],
        gameType: 'mystery-detective',
        gameDataPath: 'english/english-m6',
        duration: '16 min',
        resourceTitle: { en: 'Adjectives Workshop' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m7',
        order: 7,
        grade: 6,
        emoji: '🚀',
        title: { en: 'An Indian-American Woman in Space: Kalpana Chawla' },
        description: { en: 'A small-town girl from Karnal who dreamed among airplanes and reached the stars aboard space shuttle Columbia, inspiring millions.' },
        concepts: [
            'Biography & Non-Fiction',
            'Space Mission Vocabulary',
            'Overcoming Obstacles',
            'Interview Questions',
            'Prefixes (un-, in-, dis-)'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'english/english-m7',
        duration: '17 min',
        resourceTitle: { en: 'Kalpana Chawla Tribute' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m8',
        order: 8,
        grade: 6,
        emoji: '📍',
        title: { en: 'Prepositions: Position and Time' },
        description: { en: 'Is the naughty cat under the table, on the roof, or jumping through the window? Master in, on, at, between, and behind with playful maps.' },
        concepts: [
            'Prepositions of Place',
            'Prepositions of Time (at, on, in)',
            'Prepositions of Direction',
            'Common Preposition Pairs',
            'Picture Story Mapping'
        ],
        gameType: 'letter-builder',
        gameDataPath: 'english/english-m8',
        duration: '15 min',
        resourceTitle: { en: 'Prepositions Map Game' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m9',
        order: 9,
        grade: 6,
        emoji: '🏫',
        title: { en: 'A Different Kind of School: Empathy and Kindness' },
        description: { en: 'Visit Miss Beam’s school where students take turns having blind days, lame days, and dumb days to truly understand helping each other.' },
        concepts: [
            'Empathy and Perspective-taking',
            'Inclusion and Caring',
            'Descriptive Language',
            'Compound Words',
            'Informal Letter Writing'
        ],
        gameType: 'memory-flip',
        gameDataPath: 'english/english-m9',
        duration: '16 min',
        resourceTitle: { en: 'Different Kind of School' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'english-m10',
        order: 10,
        grade: 6,
        emoji: '🔗',
        title: { en: 'Conjunctions & Sentence Building' },
        description: { en: 'Use bridge words like and, but, so, and because to connect short choppy thoughts into flowing, expressive story sentences.' },
        concepts: [
            'Coordinating Conjunctions (FANBOYS)',
            'Subordinating Conjunctions (because, although)',
            'Combining Sentences',
            'Punctuation: Commas and Full Stops',
            'Writing Short Paragraphs'
        ],
        gameType: 'sentence-maker',
        gameDataPath: 'english/english-m10',
        duration: '16 min',
        resourceTitle: { en: 'Sentence Building Studio' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    }
];

const socialClass6Modules = [
    {
        id: 'social-m1',
        order: 1,
        grade: 6,
        emoji: '🪐',
        title: { en: 'The Earth in the Solar System' },
        description: { en: 'Travel across space to meet our Sun, the eight wandering planets, twinkling constellations, asteroids, and our shiny companion the Moon.' },
        concepts: [
            'Celestial Bodies & Constellations',
            'The Sun and Planets',
            'The Earth: A Unique Planet',
            'The Moon & Phases',
            'Asteroids and Meteoroids'
        ],
        gameType: 'label-picture',
        gameDataPath: 'social/social-m1',
        duration: '16 min',
        resourceTitle: { en: 'Solar System Atlas' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m2',
        order: 2,
        grade: 6,
        emoji: '🌐',
        title: { en: 'Globe: Latitudes and Longitudes' },
        description: { en: 'Spin a miniature globe of Earth! Locate places using the Equator, the Tropic of Cancer, Prime Meridian, and calculate standard time zones.' },
        concepts: [
            'Axis and Poles',
            'Equator & Important Parallels',
            'Heat Zones of the Earth',
            'Longitudes and Prime Meridian',
            'Longitude and Time Zones'
        ],
        gameType: 'balance-scale',
        gameDataPath: 'social/social-m2',
        duration: '16 min',
        resourceTitle: { en: 'Globe and Time Lab' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m3',
        order: 3,
        grade: 6,
        emoji: '☀️',
        title: { en: 'Motions of the Earth: Day, Night & Seasons' },
        description: { en: 'Why do we wake up to sunrise and sleep at sunset? Discover how Earth spins on its axis for day and night, and orbits the sun creating seasons.' },
        concepts: [
            'Rotation and Day/Night',
            'Revolution and Leap Year',
            'Summer and Winter Solstice',
            'Equinox',
            'Why Seasons Change'
        ],
        gameType: 'true-false-runner',
        gameDataPath: 'social/social-m3',
        duration: '15 min',
        resourceTitle: { en: 'Earth Motions Guide' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m4',
        order: 4,
        grade: 6,
        emoji: '🗺️',
        title: { en: 'Maps and Directions: Finding Our Way' },
        description: { en: 'Read treasure maps and road atlases! Learn the four cardinal directions (North, South, East, West), map scale, and colorful map symbols.' },
        concepts: [
            'Physical, Political & Thematic Maps',
            'Cardinal & Intermediate Directions',
            'Map Scale (Large vs Small)',
            'Conventional Symbols',
            'Sketch and Plan'
        ],
        gameType: 'label-picture',
        gameDataPath: 'social/social-m4',
        duration: '15 min',
        resourceTitle: { en: 'Cartography & Map Reading' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m5',
        order: 5,
        grade: 6,
        emoji: '🌊',
        title: { en: 'Major Domains of the Earth' },
        description: { en: 'Explore rock continents (Lithosphere), vast blue oceans (Hydrosphere), the blanket of air we breathe (Atmosphere), and the realm of life (Biosphere).' },
        concepts: [
            'The 7 Continents',
            'The 5 Oceans',
            'Layers of the Atmosphere',
            'The Biosphere: Zone of Life',
            'Environmental Balance'
        ],
        gameType: 'sort-bins',
        gameDataPath: 'social/social-m5',
        duration: '16 min',
        resourceTitle: { en: 'Domains of the Earth Guide' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m6',
        order: 6,
        grade: 6,
        emoji: '🏺',
        title: { en: 'What, Where, How & When? History Begins' },
        description: { en: 'How do historians read the past? Inspect ancient palm-leaf manuscripts, stone inscriptions, buried pottery, and coins found in deep excavations.' },
        concepts: [
            'How People Lived Along Rivers',
            'Manuscripts and Inscriptions',
            'Archaeology & Excavations',
            'Dates in History (BC/BCE, AD/CE)',
            'One Past or Many Pasts?'
        ],
        gameType: 'order-it',
        gameDataPath: 'social/social-m6',
        duration: '16 min',
        resourceTitle: { en: 'Ancient History Explorer' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m7',
        order: 7,
        grade: 6,
        emoji: '🌾',
        title: { en: 'From Gathering to Growing Food' },
        description: { en: 'Early hunter-gatherers lived in caves like Bhimbetka. Watch how humans learned to tame animals, plant wheat and barley seeds, and build settled villages.' },
        concepts: [
            'Hunter-Gatherer Life & Cave Paintings',
            'Finding Fire & Stone Tools',
            'Beginnings of Farming and Herding',
            'Settled Life: Houses & Pots',
            'Neolithic Sites in India (Mehrgarh)'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'social/social-m7',
        duration: '16 min',
        resourceTitle: { en: 'Early Human Settlements' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m8',
        order: 8,
        grade: 6,
        emoji: '🧱',
        title: { en: 'In the Earliest Cities: Indus Valley' },
        description: { en: 'Walk through Harappa and Mohenjo-Daro! Marvel at baked brick houses, wide streets with covered drains, the Great Bath, and mysterious animal seals.' },
        concepts: [
            'The Story of Harappa',
            'City Layout & Covered Drainage',
            'The Great Bath at Mohenjo-Daro',
            'Life in the City: Crafts & Seals',
            'Trade & Mystery of City Decline'
        ],
        gameType: 'memory-flip',
        gameDataPath: 'social/social-m8',
        duration: '17 min',
        resourceTitle: { en: 'Indus Valley Civilisation' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m9',
        order: 9,
        grade: 6,
        emoji: '🇮🇳',
        title: { en: 'Understanding Diversity in India' },
        description: { en: 'From the snows of Ladakh to the spice gardens of Kerala, celebrate how diverse languages, delicious foods, and vibrant festivals unite India in harmony.' },
        concepts: [
            'Meaning of Diversity',
            'Comparison: Ladakh and Kerala',
            'Historical & Geographical Influences',
            'Unity in Diversity',
            'Prejudice and Discrimination'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'social/social-m9',
        duration: '15 min',
        resourceTitle: { en: 'Unity in Diversity Guide' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'social-m10',
        order: 10,
        grade: 6,
        emoji: '🏛️',
        title: { en: 'What is Government? Local Panchayats' },
        description: { en: 'Who builds roads, provides clean drinking water, and runs schools? Learn how village Gram Sabhas and governments work together for the people.' },
        concepts: [
            'Levels of Government (Local, State, National)',
            'Laws and the Citizen',
            'Democracy vs Monarchy',
            'The Gram Sabha & Panchayat',
            'Women in Local Governance'
        ],
        gameType: 'sort-bins',
        gameDataPath: 'social/social-m10',
        duration: '16 min',
        resourceTitle: { en: 'Civics & Local Governance' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    }
];

const computersClass6Modules = [
    {
        id: 'computers-m1',
        order: 1,
        grade: 6,
        emoji: '💻',
        title: { en: 'Meet the Computer: Hardware & Software' },
        description: { en: 'Peek inside the digital world! Learn the difference between physical parts you can touch (hardware) and programs that bring it to life (software).' },
        concepts: [
            'What is a Computer?',
            'Hardware Components',
            'Software & Operating Systems',
            'Characteristics of Computers',
            'Types of Computers (Desktop, Laptop, Tablet)'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'computers/computers-m1',
        duration: '15 min',
        resourceTitle: { en: 'Computer Hardware & Software' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m2',
        order: 2,
        grade: 6,
        emoji: '🖱️',
        title: { en: 'Input and Output Devices' },
        description: { en: 'Feed instructions into the computer with keyboards, mice, and webcams, and see results shine on monitors or print out on paper.' },
        concepts: [
            'Keyboard and Mouse Types',
            'Microphone & Webcam',
            'Monitor Displays & Speakers',
            'Printers and Scanners',
            'Storage Devices (USB, Hard Disk)'
        ],
        gameType: 'label-picture',
        gameDataPath: 'computers/computers-m2',
        duration: '15 min',
        resourceTitle: { en: 'Input Output Devices Guide' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m3',
        order: 3,
        grade: 6,
        emoji: '🧠',
        title: { en: 'The CPU: Brain of the Computer' },
        description: { en: 'Discover how the Central Processing Unit thinks at lightning speed using its Control Unit, Arithmetic Logic Unit, and memory registers.' },
        concepts: [
            'What is the CPU?',
            'Arithmetic Logic Unit (ALU)',
            'Control Unit (CU)',
            'Memory: RAM and ROM',
            'How Data is Processed (IPO Cycle)'
        ],
        gameType: 'memory-flip',
        gameDataPath: 'computers/computers-m3',
        duration: '16 min',
        resourceTitle: { en: 'Inside the CPU Brain' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m4',
        order: 4,
        grade: 6,
        emoji: '📁',
        title: { en: 'Files & Folders: Organizing Your Work' },
        description: { en: 'Never lose your homework drawings again! Create tidy folders, rename files, copy notes, and organize your desktop like an organized digital wizard.' },
        concepts: [
            'What is a File and File Extension?',
            'Creating & Renaming Folders',
            'Copying and Moving Files',
            'Deleting and Recycle Bin',
            'Organizing Drives and Cloud Storage'
        ],
        gameType: 'order-it',
        gameDataPath: 'computers/computers-m4',
        duration: '15 min',
        resourceTitle: { en: 'File Management Handbook' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m5',
        order: 5,
        grade: 6,
        emoji: '⌨️',
        title: { en: 'Typing and Keyboard Mastery' },
        description: { en: 'Rest fingers on the home row (ASDF JKL;) and fly across the keys! Master Shift, Caps Lock, Spacebar, Enter, and nifty keyboard shortcuts.' },
        concepts: [
            'Home Row Finger Placement',
            'Function Keys and Special Keys',
            'Typing Accuracy & Speed',
            'Helpful Shortcuts (Ctrl+C, Ctrl+V, Ctrl+Z)',
            'Typing in English and Telugu Script'
        ],
        gameType: 'letter-builder',
        gameDataPath: 'computers/computers-m5',
        duration: '15 min',
        resourceTitle: { en: 'Touch Typing Studio' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m6',
        order: 6,
        grade: 6,
        emoji: '🎨',
        title: { en: 'Digital Art & Paint Magic' },
        description: { en: 'Paint colorful scenery, cars, and rainbow patterns with digital brushes, geometric shape stamps, color picker eyedroppers, and eraser tools.' },
        concepts: [
            'MS Paint / Canvas Tools',
            'Brushes, Pencil and Eraser',
            'Geometric Shapes & Fill with Color',
            'Color Palette & Custom Colors',
            'Saving Images (PNG, JPG)'
        ],
        gameType: 'block-puzzle',
        gameDataPath: 'computers/computers-m6',
        duration: '16 min',
        resourceTitle: { en: 'Digital Art Workshop' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m7',
        order: 7,
        grade: 6,
        emoji: '🌐',
        title: { en: 'Introduction to the Internet & World Wide Web' },
        description: { en: 'How does information travel from London to Hyderabad in seconds? Discover web browsers, URLs, search engines, and hyperlinks.' },
        concepts: [
            'What is the Internet?',
            'Web Browsers (Chrome, Edge)',
            'What is a URL and Website?',
            'Searching Safely Online',
            'Email & Video Calls Basics'
        ],
        gameType: 'true-false-runner',
        gameDataPath: 'computers/computers-m7',
        duration: '16 min',
        resourceTitle: { en: 'Internet Explorer Guide' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m8',
        order: 8,
        grade: 6,
        emoji: '🛡️',
        title: { en: 'Cyber Safety: Superpowers to Stay Safe Online' },
        description: { en: 'Build an impenetrable password shield, never share private details with online strangers, and spot suspicious links like a digital superhero.' },
        concepts: [
            'Strong Passwords & Secret Keys',
            'Protecting Personal Information',
            'Strangers & Online Etiquette',
            'Suspicious Links & Pop-ups',
            'Asking Parents & Teachers for Help'
        ],
        gameType: 'mystery-detective',
        gameDataPath: 'computers/computers-m8',
        duration: '16 min',
        resourceTitle: { en: 'Cyber Safety Superhero Badge' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m9',
        order: 9,
        grade: 6,
        emoji: '🐱',
        title: { en: 'Fun with Scratch: Blocks & Sprites' },
        description: { en: 'Snap colorful puzzle blocks together to make an animated cat dance, meow, glide across the stage, and respond to your keyboard presses.' },
        concepts: [
            'What is Scratch?',
            'Sprites and Stage',
            'Motion Blocks (Move, Turn)',
            'Looks & Sound Blocks',
            'When Green Flag Clicked Event'
        ],
        gameType: 'match-pairs',
        gameDataPath: 'computers/computers-m9',
        duration: '18 min',
        resourceTitle: { en: 'Scratch Coding Starter' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    },
    {
        id: 'computers-m10',
        order: 10,
        grade: 6,
        emoji: '🧩',
        title: { en: 'Algorithms: Step-by-Step Thinking' },
        description: { en: 'How do you brush teeth, make a glass of lemonade, or win a maze game? Write clear step-by-step algorithms and draw friendly flowcharts.' },
        concepts: [
            'What is an Algorithm?',
            'Step-by-Step Problem Solving',
            'Sequencing in Daily Life',
            'Introduction to Flowcharts',
            'Loops and Decision Making'
        ],
        gameType: 'order-it',
        gameDataPath: 'computers/computers-m10',
        duration: '17 min',
        resourceTitle: { en: 'Algorithms & Logic Workshop' },
        videos: { en: 'https://www.youtube.com/watch?v=0k1W6K6_kS0' }
    }
];

export const courses: Course[] = [
  {
    id: 'maths-6',
    subjectKey: 'maths',
    grade: 6,
    title: { en: 'Mathematics' },
    category: 'Core',
    description: {
      en: 'Explore numbers, shapes, fractions, and measurements with Numi the Owl in your sunny garden!',
    },
    color: '#ea580c',
    bgColor: '#fff7ed',
    borderColor: '#fed7aa',
    icon: '📐',
    buddy: BUDDIES.maths,
    modules: mathsClass6Modules,
  },
  {
    id: 'science-6',
    subjectKey: 'science',
    grade: 6,
    title: { en: 'Science' },
    category: 'Core',
    description: {
      en: 'Investigate plants, light, food, magnets, and body bones with Sparky the Squirrel!',
    },
    color: '#16a34a',
    bgColor: '#f0fdf4',
    borderColor: '#bbf7d0',
    icon: '🔬',
    buddy: BUDDIES.science,
    modules: scienceClass6Modules,
  },
  {
    id: 'english-6',
    subjectKey: 'english',
    grade: 6,
    title: { en: 'English' },
    category: 'Languages',
    description: {
      en: 'Fly through joyful stories, friendly grammar, and creative word adventures with Pip the Parrot!',
    },
    color: '#0284c7',
    bgColor: '#f0f9ff',
    borderColor: '#bae6fd',
    icon: '📚',
    buddy: BUDDIES.english,
    modules: englishClass6Modules,
  },
  {
    id: 'social-6',
    subjectKey: 'social',
    grade: 6,
    title: { en: 'Social Studies' },
    category: 'Core',
    description: {
      en: 'Travel through ancient kingdoms, earth maps, solar systems, and diverse cultures with Tara the Turtle!',
    },
    color: '#9333ea',
    bgColor: '#faf5ff',
    borderColor: '#e9d5ff',
    icon: '🌍',
    buddy: BUDDIES.social,
    modules: socialClass6Modules,
  },
  {
    id: 'computers-6',
    subjectKey: 'computers',
    grade: 6,
    title: { en: 'Computer Science' },
    category: 'Practical Skills',
    description: {
      en: 'Unleash digital superpowers with hardware, keyboarding, Scratch blocks, and cyber safety with Byte the Robot!',
    },
    color: '#4f46e5',
    bgColor: '#eef2ff',
    borderColor: '#c7d2fe',
    icon: '💻',
    buddy: BUDDIES.computers,
    modules: computersClass6Modules,
  },
];

export function getCourseById(courseId: string): Course | undefined {
  const direct = courses.find((c) => c.id === courseId);
  if (direct) return direct;
  const baseKey = courseId.replace(/-[567]$/, '');
  const bySubject = courses.find((c) => c.id === baseKey || c.subjectKey === baseKey);
  if (bySubject) return bySubject;
  const legacyMap: Record<string, string> = { python: 'maths', dbms: 'science', dsa: 'computers', ml: 'social' };
  const mapped = legacyMap[courseId];
  return mapped ? courses.find((c) => c.subjectKey === mapped) : undefined;
}

export function getModuleById(moduleId: string): { course: Course; module: ModuleDef } | undefined {
  for (const c of courses) {
    const mod = c.modules.find((m) => m.id === moduleId);
    if (mod) return { course: c, module: mod };
  }
  for (const c of courses) {
    const candidate = c.modules.find((m) => {
      const numPart = m.id.replace(/^[a-z]+-6?-?/, '');
      const reqPart = moduleId.replace(/^[a-z]+-6?-?/, '');
      return numPart === reqPart && m.id.startsWith(c.subjectKey);
    });
    if (candidate) return { course: c, module: candidate };
  }
  return undefined;
}

export function getBuddyForModule(moduleId: string): BuddyCharacter | undefined {
  const entry = getModuleById(moduleId);
  return entry ? entry.course.buddy : undefined;
}
