export type GrammarRole =
  | "subject"
  | "object"
  | "verb"
  | "particle"
  | "auxiliary"
  | "adjective"
  | "adverb"
  | "preposition"
  | "postposition"
  | "conjunction"
  | "interjection"
  | "copula"
  | "determiner"
  | "numeral";

export interface AlignedWord {
  text: string;
  lemma?: string;
}

export interface AlignmentGroup {
  groupId: number;
  role: GrammarRole;
  words: Record<string, AlignedWord>;
}

export interface Sentence {
  id: string;
  sceneId: string;
  translations: Record<string, string>;
  alignmentGroups: AlignmentGroup[];
  audioUrls: Record<string, string>;
}

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Scene {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  icon: string;
  difficulty: Difficulty;
  sentences: Sentence[];
}

export type Mastery = 0 | 1 | 2 | 3;

export const MASTERY_LABELS: Record<Mastery, string> = {
  0: "new",
  1: "learning",
  2: "familiar",
  3: "mastered",
};
