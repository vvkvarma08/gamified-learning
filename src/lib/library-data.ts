export type LibraryItemType = 'textbook' | 'video' | 'practice' | 'reference';
export type Grade = 6;

export interface LibraryItem {
  id: string;
  title: string;
  source: string;
  url: string;
  description: string;
  grade: Grade;
  subject: 'Mathematics' | 'Science' | 'English' | 'Social Studies' | 'Computer Basics';
  subjectKey: 'maths' | 'science' | 'english' | 'social' | 'computers';
  type: LibraryItemType;
  language: 'en';
  color: string;
  emoji: string;
  safeNote?: string;
}

// Backward-compatible alias
export type Book = LibraryItem;

export const books: LibraryItem[] = [
  // ================= MATHEMATICS =================
  {
    id: 'ndli-math-6',
    title: 'NCERT Class 6 Mathematics Textbooks & Guides',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=NCERT+Class+6+Mathematics',
    description: 'Official Class 6 mathematics digital textbooks, practice sets, and concept notes covering integers, fractions, algebra, and geometry.',
    grade: 6,
    subject: 'Mathematics',
    subjectKey: 'maths',
    type: 'textbook',
    language: 'en',
    color: '#e0f2fe',
    emoji: '📐',
  },
  {
    id: 'ndli-math-fractions',
    title: 'Fractions, Decimals & Number Play on NDLI',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Class+6+Mathematics+Fractions',
    description: 'Curated Indian national repository resources for understanding fractional parts, number lines, operations, and arithmetic problem solving.',
    grade: 6,
    subject: 'Mathematics',
    subjectKey: 'maths',
    type: 'practice',
    language: 'en',
    color: '#dbeafe',
    emoji: '🔢',
  },
  {
    id: 'ndli-math-geometry',
    title: 'Basic Geometrical Ideas & Mensuration Collection',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Class+6+Mathematics+Geometry',
    description: 'Interactive geometry figures, perimeter and area guides, angles, lines, and symmetry papers for middle school students.',
    grade: 6,
    subject: 'Mathematics',
    subjectKey: 'maths',
    type: 'reference',
    language: 'en',
    color: '#ede9fe',
    emoji: '📚',
  },

  // ================= SCIENCE =================
  {
    id: 'ndli-science-6',
    title: 'NCERT Class 6 General Science Repository',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=NCERT+Class+6+Science',
    description: 'Comprehensive school science books and multimedia guides explaining food components, materials, living organisms, and motion.',
    grade: 6,
    subject: 'Science',
    subjectKey: 'science',
    type: 'textbook',
    language: 'en',
    color: '#dcfce7',
    emoji: '🔬',
  },
  {
    id: 'ndli-science-plants',
    title: 'Getting to Know Plants & Living Organisms',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Class+6+Science+Plants',
    description: 'Field guides, botanical diagrams, roots and leaf structures, habitats, and adaptation studies from leading educational institutions.',
    grade: 6,
    subject: 'Science',
    subjectKey: 'science',
    type: 'reference',
    language: 'en',
    color: '#f0fdf4',
    emoji: '🌱',
  },
  {
    id: 'ndli-science-light',
    title: 'Light, Shadows, Electricity & Circuits',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Class+6+Science+Light+Electricity',
    description: 'Practical experiments, circuit diagrams, pinhole camera projects, conductors, insulators, and magnetic discovery materials.',
    grade: 6,
    subject: 'Science',
    subjectKey: 'science',
    type: 'practice',
    language: 'en',
    color: '#ccfbf1',
    emoji: '💡',
  },

  // ================= ENGLISH =================
  {
    id: 'ndli-english-honeysuckle',
    title: 'NCERT Class 6 English Honeysuckle & Story Readers',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=NCERT+Class+6+English+Honeysuckle',
    description: 'Classic school literature reader featuring stories like Who Did Patricks Homework, Taro Reward, and poetry collections.',
    grade: 6,
    subject: 'English',
    subjectKey: 'english',
    type: 'textbook',
    language: 'en',
    color: '#fef3c7',
    emoji: '📖',
  },
  {
    id: 'ndli-english-grammar',
    title: 'English Grammar & Creative Writing Collection',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Class+6+English+Grammar',
    description: 'Foundational grammar guides for parts of speech, nouns, tenses, sentence formation, vocabulary builders, and reading exercises.',
    grade: 6,
    subject: 'English',
    subjectKey: 'english',
    type: 'practice',
    language: 'en',
    color: '#fffbeb',
    emoji: '✍️',
  },
  {
    id: 'ndli-english-stories',
    title: 'Children Folklore & Short Stories on NDLI',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Class+6+English+Stories',
    description: 'Engaging illustrated short stories, fables, and moral tales curated for middle school reading fluency and comprehension.',
    grade: 6,
    subject: 'English',
    subjectKey: 'english',
    type: 'reference',
    language: 'en',
    color: '#fef9c3',
    emoji: '🦜',
  },

  // ================= SOCIAL STUDIES =================
  {
    id: 'ndli-social-history',
    title: 'Our Pasts: Ancient Indian History & Heritage',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=NCERT+Class+6+History+Our+Pasts',
    description: 'Archaeological findings from Harappa, early hunter-gatherers, Ashoka, ancient kingdoms, and art collections on NDLI.',
    grade: 6,
    subject: 'Social Studies',
    subjectKey: 'social',
    type: 'textbook',
    language: 'en',
    color: '#fed7aa',
    emoji: '🏛️',
  },
  {
    id: 'ndli-social-geography',
    title: 'The Earth Our Habitat: Solar System & Maps',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=NCERT+Class+6+Geography+The+Earth+Our+Habitat',
    description: 'Geography textbooks, globe diagrams, latitudes, longitudes, Earth motions, continents, oceans, and India relief maps.',
    grade: 6,
    subject: 'Social Studies',
    subjectKey: 'social',
    type: 'reference',
    language: 'en',
    color: '#ffedd5',
    emoji: '🗺️',
  },
  {
    id: 'ndli-social-civics',
    title: 'Social & Political Life: Diversity & Governance',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=NCERT+Class+6+Social+and+Political+Life',
    description: 'Civic awareness guides exploring diversity, democratic government, Panchayati Raj, and rural/urban livelihoods.',
    grade: 6,
    subject: 'Social Studies',
    subjectKey: 'social',
    type: 'practice',
    language: 'en',
    color: '#fed7aa',
    emoji: '⚖️',
  },

  // ================= COMPUTER BASICS =================
  {
    id: 'ndli-comp-basics',
    title: 'Computer Basics & Hardware Foundations',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Computer+Basics+Class+6',
    description: 'Introductory digital literacy textbooks covering CPU parts, memory, input/output peripherals, Windows basics, and file management.',
    grade: 6,
    subject: 'Computer Basics',
    subjectKey: 'computers',
    type: 'textbook',
    language: 'en',
    color: '#e0e7ff',
    emoji: '💻',
  },
  {
    id: 'ndli-comp-logic',
    title: 'Algorithms, Flowcharts & Computational Thinking',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Computer+Science+Middle+School',
    description: 'Step-by-step guides on sequencing, problem solving, flowcharts, and block programming concepts for young computer learners.',
    grade: 6,
    subject: 'Computer Basics',
    subjectKey: 'computers',
    type: 'practice',
    language: 'en',
    color: '#c7d2fe',
    emoji: '🚀',
  },
  {
    id: 'ndli-comp-safety',
    title: 'Digital Citizenship & Safe Internet for Students',
    source: 'National Digital Library of India (NDLI)',
    url: 'https://ndl.iitkgp.ac.in/result?q=Programming+for+School+Students',
    description: 'NDLI learning modules on cyber safety, etiquette, password protection, and safe exploration of digital resources.',
    grade: 6,
    subject: 'Computer Basics',
    subjectKey: 'computers',
    type: 'reference',
    language: 'en',
    color: '#ede9fe',
    emoji: '🛡️',
  },
];

export function getBook(id: string): LibraryItem | undefined {
  return books.find((b) => b.id === id);
}
