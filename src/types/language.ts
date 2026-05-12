export interface Script {
  code: string;
  name: string;
}

export interface GrammarProfile {
  wordOrder: "SVO" | "SOV" | "VSO" | "VOS" | "OVS" | "OSV";
  hasCaseSystem: boolean;
  hasGenderSystem: boolean;
  tenseSystem: string;
  politenessLevels?: string[];
}

export interface LanguageHistory {
  summary: Record<string, string>;
  timeline: Array<{
    period: string;
    event: Record<string, string>;
  }>;
  notableFeatures: Array<{
    name: Record<string, string>;
    description: Record<string, string>;
  }>;
  influences: Array<{
    language: string;
    type: "borrowed_from" | "influenced";
    examples: string[];
  }>;
}

export interface Language {
  code: string;
  version: string;
  name: Record<string, string>;
  nativeName: string;
  familyId: string;
  groupId: string;
  scripts: Script[];
  direction: "ltr" | "rtl";
  grammarProfile: GrammarProfile;
  stats: {
    wordCount: number;
    sentenceCount: number;
    sceneCount: number;
  };
  dependencies?: string[];
  history?: LanguageHistory;
}

export type RelationType = "cognate" | "borrowed" | "uncertain";

export interface LanguageGroup {
  id: string;
  familyId: string;
  name: Record<string, string>;
  type: "language_family" | "cultural_sphere";
  languages: Language[];
}

export interface LanguageFamily {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  type: "language_family" | "cultural_sphere";
  groups: LanguageGroup[];
}
