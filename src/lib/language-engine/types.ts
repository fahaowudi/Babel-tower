import { Language, LanguageFamily, LanguageGroup, RelationType } from "@/types/language";
import { Word, CognateGroup } from "@/types/word";
import { Scene, Sentence, AlignmentGroup } from "@/types/lesson";

export interface LanguagePack {
  manifest: Language;
  words: Word[];
  sentences: Sentence[];
}

export interface LanguageEngine {
  families: LanguageFamily[];
  languages: Map<string, Language>;
  words: Map<string, Word[]>;
  sentences: Map<string, Sentence>;
  scenes: Map<string, Scene>;
  cognateGroups: CognateGroup[];
}

export interface AlignedResult {
  sentence: Sentence;
  selectedLanguages: string[];
  alignmentGroups: AlignmentGroup[];
}
