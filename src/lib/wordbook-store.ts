import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WordbookEntry {
  wordId: string;
  languageCode: string;
  text: string;
  romanization: string;
  gloss: string;
  addedAt: number;
  mastery: 0 | 1 | 2 | 3;
}

interface WordbookState {
  entries: WordbookEntry[];
  addEntry: (entry: Omit<WordbookEntry, "addedAt" | "mastery">) => void;
  removeEntry: (wordId: string, languageCode: string) => void;
  setMastery: (wordId: string, languageCode: string, mastery: 0 | 1 | 2 | 3) => void;
}

export const useWordbookStore = create<WordbookState>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (entry) =>
        set((state) => {
          if (state.entries.some(
            (e) => e.wordId === entry.wordId && e.languageCode === entry.languageCode
          )) return state;
          return {
            entries: [{ ...entry, addedAt: Date.now(), mastery: 0 }, ...state.entries],
          };
        }),
      removeEntry: (wordId, languageCode) =>
        set((state) => ({
          entries: state.entries.filter(
            (e) => !(e.wordId === wordId && e.languageCode === languageCode)
          ),
        })),
      setMastery: (wordId, languageCode, mastery) =>
        set((state) => ({
          entries: state.entries.map((e) =>
            e.wordId === wordId && e.languageCode === languageCode
              ? { ...e, mastery }
              : e
          ),
        })),
    }),
    { name: "babel-tower-wordbook" }
  )
);
