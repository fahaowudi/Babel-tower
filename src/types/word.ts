import { RelationType } from "./language";

export interface WrittenForm {
  text: string;
  script: string;
  romanization: string;
}

export interface Meaning {
  gloss: Record<string, string>;
  definition: Record<string, string>;
}

export interface ProtoForm {
  language: string;
  form: string;
}

export interface Etymology {
  protoForms: ProtoForm[];
  cognateGroupId: string;
  relationType: RelationType;
  notes: string;
}

export interface Word {
  id: string;
  languageCode: string;
  writtenForms: WrittenForm[];
  pronunciation: {
    ipa: string;
    audioUrl: string;
  };
  partOfSpeech: string[];
  meanings: Meaning[];
  etymology: Etymology;
  frequency: number;
}

export interface CognateWord {
  languageCode: string;
  wordId: string;
  form: string;
}

export interface CognateGroup {
  id: string;
  protoForm: string;
  protoLanguage: string;
  meaning: Record<string, string>;
  confidence: RelationType;
  source: string;
  words: CognateWord[];
}
