import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LanguageSelection {
  nativeLanguage: string;
  targetLanguages: string[];
}

interface AppState extends LanguageSelection {
  speechRate: number;
  setNativeLanguage: (lang: string) => void;
  addTargetLanguage: (lang: string) => void;
  removeTargetLanguage: (lang: string) => void;
  setTargetLanguages: (langs: string[]) => void;
  setSpeechRate: (rate: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      nativeLanguage: "zh",
      targetLanguages: ["en"],
      speechRate: 1.0,
      setNativeLanguage: (lang) => set({ nativeLanguage: lang }),
      addTargetLanguage: (lang) =>
        set((state) => {
          if (state.targetLanguages.includes(lang) || state.targetLanguages.length >= 2) {
            return state;
          }
          return { targetLanguages: [...state.targetLanguages, lang] };
        }),
      removeTargetLanguage: (lang) =>
        set((state) => ({
          targetLanguages: state.targetLanguages.filter((l) => l !== lang),
        })),
      setTargetLanguages: (langs) => set({ targetLanguages: langs.slice(0, 2) }),
      setSpeechRate: (rate) => set({ speechRate: rate }),
    }),
    { name: "babel-tower-lang" }
  )
);
