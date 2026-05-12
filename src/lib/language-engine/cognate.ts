import { getEngine } from "./loader";
import type { CognateGroup, Word } from "@/types/word";

export function findCognateGroupByWordId(
  languageCode: string,
  wordId: string
): CognateGroup | null {
  const engine = getEngine();
  return (
    engine.cognateGroups.find((group) =>
      group.words.some((w) => w.languageCode === languageCode && w.wordId === wordId)
    ) ?? null
  );
}

export function findCognateGroupById(groupId: string): CognateGroup | null {
  const engine = getEngine();
  return engine.cognateGroups.find((g) => g.id === groupId) ?? null;
}

export function getWordsByCognateGroup(groupId: string): { languageCode: string; word: Word }[] {
  const engine = getEngine();
  const group = findCognateGroupById(groupId);
  if (!group) return [];

  const result: { languageCode: string; word: Word }[] = [];
  for (const cognateWord of group.words) {
    const langWords = engine.words.get(cognateWord.languageCode);
    if (!langWords) continue;
    const word = langWords.find((w) => w.id === cognateWord.wordId);
    if (word) {
      result.push({ languageCode: cognateWord.languageCode, word });
    }
  }
  return result;
}

export function getCognateGroupsByLanguage(languageCode: string): CognateGroup[] {
  const engine = getEngine();
  return engine.cognateGroups.filter((group) =>
    group.words.some((w) => w.languageCode === languageCode)
  );
}
