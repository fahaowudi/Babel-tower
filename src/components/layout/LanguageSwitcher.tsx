"use client";

import { useLocaleStore } from "@/i18n/locale-store";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocaleStore();

  return (
    <div className="flex items-center gap-1 text-[12px]">
      <button
        onClick={() => setLocale("zh")}
        className={`px-1.5 py-0.5 rounded transition-colors ${
          locale === "zh"
            ? "text-[var(--color-accent)] font-medium"
            : "text-[var(--color-text-light)] hover:text-[var(--color-text)]"
        }`}
      >
        中
      </button>
      <span className="text-[var(--color-border)]">/</span>
      <button
        onClick={() => setLocale("en")}
        className={`px-1.5 py-0.5 rounded transition-colors ${
          locale === "en"
            ? "text-[var(--color-accent)] font-medium"
            : "text-[var(--color-text-light)] hover:text-[var(--color-text)]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
