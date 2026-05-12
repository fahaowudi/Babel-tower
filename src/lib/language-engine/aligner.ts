import { getEngine } from "./loader";
import type { AlignmentGroup, Sentence } from "@/types/lesson";
import type { AlignedResult } from "./types";

export function getAlignedSentence(
  sentenceId: string,
  selectedLanguages: string[]
): AlignedResult | null {
  const engine = getEngine();
  const sentence = engine.sentences.get(sentenceId);
  if (!sentence) return null;

  const filteredGroups = filterAlignmentGroups(sentence.alignmentGroups, selectedLanguages);

  return {
    sentence,
    selectedLanguages,
    alignmentGroups: filteredGroups,
  };
}

export function filterAlignmentGroups(
  groups: AlignmentGroup[],
  selectedLanguages: string[]
): AlignmentGroup[] {
  return groups.map((group) => {
    const filteredWords: Record<string, { text: string; lemma?: string }> = {};
    for (const lang of selectedLanguages) {
      if (group.words[lang]) {
        filteredWords[lang] = group.words[lang];
      }
    }
    return {
      ...group,
      words: filteredWords,
    };
  });
}

export function getSceneSentences(
  sceneId: string,
  selectedLanguages: string[]
): AlignedResult[] {
  const engine = getEngine();
  const scene = engine.scenes.get(sceneId);
  if (!scene) return [];

  return scene.sentences.map((sentence) => ({
    sentence,
    selectedLanguages,
    alignmentGroups: filterAlignmentGroups(sentence.alignmentGroups, selectedLanguages),
  }));
}

export function getAllSceneIds(): string[] {
  const engine = getEngine();
  return Array.from(engine.scenes.keys());
}
