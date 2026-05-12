"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useWordbookStore } from "@/lib/wordbook-store";
import { speak } from "@/lib/tts";

export function WordbookClient() {
  const { entries, removeEntry, setMastery } = useWordbookStore();
  const t = useTranslations("wordbook");
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState("");
  const [filterLang, setFilterLang] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  const filtered = useMemo(() => {
    let list = entries;
    if (filterLang) list = list.filter((e) => e.languageCode === filterLang);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          e.text.toLowerCase().includes(q) ||
          e.romanization.toLowerCase().includes(q) ||
          e.gloss.toLowerCase().includes(q)
      );
    }
    return list;
  }, [entries, filterLang, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const e of filtered) {
      const arr = map.get(e.languageCode) ?? [];
      arr.push(e);
      map.set(e.languageCode, arr);
    }
    return map;
  }, [filtered]);

  const languages = useMemo(
    () => [...new Set(entries.map((e) => e.languageCode))],
    [entries]
  );

  if (!mounted) {
    return (
      <div className="flex-1 max-w-6xl mx-auto px-6 py-20 w-full text-center">
        <div className="animate-pulse">
          <div className="h-8 w-32 mx-auto bg-[var(--color-bg-warm)] rounded mb-4" />
          <div className="h-4 w-48 mx-auto bg-[var(--color-bg-warm)] rounded" />
        </div>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="flex-1 max-w-6xl mx-auto px-6 py-20 w-full text-center animate-fade-in">
        <p className="text-2xl mb-2" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-muted)" }}>
          {t("emptyTitle")}
        </p>
        <p className="text-[13px] text-[var(--color-text-light)] mb-8">
          {t("emptyHint")}
        </p>
        <Link
          href="/classroom"
          className="inline-flex items-center gap-2 text-[13px] font-medium px-5 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white transition-all duration-300"
        >
          {t("goToClassroom")}
          <span>&rarr;</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-6xl mx-auto px-6 py-10 w-full">
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-[13px] text-[var(--color-text-light)] tracking-[0.15em] uppercase mb-3">
          My Wordbook
        </p>
        <div className="flex items-baseline gap-3">
          <h2 className="text-3xl" style={{ fontFamily: "var(--font-display)" }}>
            {t("headerLabel")}
          </h2>
          <span className="text-[13px] text-[var(--color-text-light)]">
            {t("entryCount", { count: entries.length, langCount: languages.length })}
          </span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-6 flex-wrap animate-fade-in-up stagger-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="text-[13px] px-3 py-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-light)] bg-transparent focus:border-[var(--color-accent)] focus:outline-none transition-colors w-48"
        />
        <button
          onClick={() => setFilterLang(null)}
          className={`text-[12px] px-2.5 py-1 rounded-full border transition-all duration-200 ${
            !filterLang
              ? "border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent-bg)]"
              : "border-[var(--color-border-light)] text-[var(--color-text-light)] hover:border-[var(--color-text-light)]"
          }`}
        >
          {t("allFilter")}
        </button>
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => setFilterLang(filterLang === lang ? null : lang)}
            className={`text-[12px] px-2.5 py-1 rounded-full border transition-all duration-200 ${
              filterLang === lang
                ? "border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent-bg)]"
                : "border-[var(--color-border-light)] text-[var(--color-text-light)] hover:border-[var(--color-text-light)]"
            }`}
          >
            {t(`languageNames.${lang}`) || lang}
          </button>
        ))}
      </div>

      {/* Grouped entries */}
      <div className="space-y-8">
        {[...grouped.entries()].map(([lang, words]) => (
          <div key={lang}>
            <h3 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-3">
              {t(`languageNames.${lang}`) || lang}
              <span className="ml-2 text-[var(--color-text-light)]">{words.length}</span>
            </h3>
            <div className="space-y-2">
              {words.map((entry) => {
                const key = `${entry.languageCode}-${entry.wordId}`;
                return (
                  <div
                    key={key}
                    className="group flex items-center gap-4 border border-[var(--color-border-light)] rounded-[var(--radius-md)] px-4 py-3 hover:border-[var(--color-border)] transition-colors"
                  >
                    {/* Word */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-lg" style={{ fontFamily: "var(--font-display)" }}>
                          {entry.text}
                        </span>
                        {entry.romanization && (
                          <span className="text-[12px] text-[var(--color-text-light)]">
                            {entry.romanization}
                          </span>
                        )}
                      </div>
                      {entry.gloss && (
                        <p className="text-[12px] text-[var(--color-text-muted)] mt-0.5 truncate">
                          {entry.gloss}
                        </p>
                      )}
                    </div>

                    {/* Mastery dots */}
                    <div className="flex items-center gap-1">
                      {([0, 1, 2, 3] as const).map((level) => (
                        <button
                          key={level}
                          onClick={() => setMastery(entry.wordId, entry.languageCode, level)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            entry.mastery >= level
                              ? "bg-[var(--color-accent)]"
                              : "bg-[var(--color-border)]"
                          }`}
                          aria-label={t(`mastery.${level}`)}
                        />
                      ))}
                    </div>

                    {/* Play */}
                    <button
                      onClick={async () => {
                        if (playingId === key) return;
                        setPlayingId(key);
                        try { await speak(entry.text, entry.languageCode, entry.wordId); }
                        finally { setPlayingId(null); }
                      }}
                      className={`text-[var(--color-text-light)] hover:text-[var(--color-accent)] transition-colors p-1 ${
                        playingId === key ? "animate-pulse text-[var(--color-accent)]" : ""
                      }`}
                      aria-label={t("playAria")}
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 5.5h2.5L8 2.5v11L4.5 10.5H2a.5.5 0 01-.5-.5V6a.5.5 0 01.5-.5z" fill="currentColor" stroke="none" />
                        <path d="M10.5 5.5a3.5 3.5 0 010 5" />
                      </svg>
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => removeEntry(entry.wordId, entry.languageCode)}
                      className="text-[var(--color-text-light)] hover:text-red-500 transition-colors p-1 opacity-0 group-hover:opacity-100"
                      aria-label={t("deleteAria")}
                    >
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M1 1l12 12M13 1L1 13" />
                      </svg>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 animate-fade-in">
          <p className="text-[13px] text-[var(--color-text-light)]">
            {t("noMatch")}
          </p>
        </div>
      )}
    </div>
  );
}
