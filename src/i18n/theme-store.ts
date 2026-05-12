import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light" as Theme,
      setTheme: (theme: Theme) => set({ theme }),
    }),
    { name: "babel-tower-theme" }
  )
);
