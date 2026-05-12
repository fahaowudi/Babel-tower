import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Locale = "zh" | "en";

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      locale: "zh" as Locale,
      setLocale: (locale: Locale) => set({ locale }),
    }),
    { name: "babel-tower-locale" }
  )
);
