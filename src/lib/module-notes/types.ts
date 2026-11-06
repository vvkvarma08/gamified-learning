export interface ModuleConceptNote {
  concept: string;
  explanation: string; // child-friendly, max 150 words
  example?: string; // one real-life example (cricket, mangoes, buses, kites, etc.)
  rememberThis?: string; // one "Remember this!" line
  exampleCode?: string; // optional backward compatibility
}

export interface ModuleNotes {
  overview: string[]; // 2-3 friendly sentences
  objectives: string[]; // 3-4 gentle goals
  concepts: ModuleConceptNote[]; // one section per concept
  keyTerms: string[];
  commonMistakes: string[]; // 2-3 friendly tips
  summary: string;
  furtherReading: string[]; // names of book chapters or safe resources
}
