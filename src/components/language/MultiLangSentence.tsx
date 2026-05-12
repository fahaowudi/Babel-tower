"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { AlignmentGroup, GrammarRole } from "@/types/lesson";
import { CognateHighlight } from "./CognateHighlight";
import { speak, stop as stopTTS } from "@/lib/tts";
import { useTranslations } from "next-intl";
import { useAppStore } from "@/lib/store";

const ROLE_COLORS: Record<string, { bg: string; text: string }> = {
  subject: { bg: "rgba(59, 130, 246, 0.08)", text: "#3B82F6" },
  object: { bg: "rgba(34, 197, 94, 0.08)", text: "#16A34A" },
  verb: { bg: "rgba(239, 68, 68, 0.08)", text: "#DC2626" },
  particle: { bg: "rgba(156, 163, 175, 0.08)", text: "#9CA3AF" },
  auxiliary: { bg: "rgba(168, 85, 247, 0.08)", text: "#A855F7" },
  adjective: { bg: "rgba(234, 179, 8, 0.08)", text: "#CA8A04" },
  adverb: { bg: "rgba(249, 115, 22, 0.08)", text: "#EA580C" },
  interjection: { bg: "rgba(236, 72, 153, 0.08)", text: "#EC4899" },
  copula: { bg: "rgba(6, 182, 212, 0.08)", text: "#06B6D4" },
  determiner: { bg: "rgba(132, 204, 22, 0.08)", text: "#84CC16" },
  preposition: { bg: "rgba(20, 184, 166, 0.08)", text: "#14B8A6" },
  postposition: { bg: "rgba(20, 184, 166, 0.08)", text: "#14B8A6" },
  conjunction: { bg: "rgba(99, 102, 241, 0.08)", text: "#6366F1" },
  numeral: { bg: "rgba(217, 119, 6, 0.08)", text: "#D97706" },
};

const ROLE_LABELS: Record<string, string> = {
  subject: "S",
  object: "O",
  verb: "V",
  particle: "P",
  auxiliary: "Aux",
  adjective: "Adj",
  adverb: "Adv",
  interjection: "Int",
  copula: "Cop",
  determiner: "Det",
  preposition: "Prep",
  postposition: "Post",
  conjunction: "Conj",
  numeral: "Num",
};

interface MultiLangSentenceProps {
  translations: Record<string, string>;
  alignmentGroups: AlignmentGroup[];
  selectedLanguages: string[];
  languageNames: Record<string, string>;
  sentenceId?: string;
  onWordClick?: (languageCode: string, groupId: number, wordText: string, lemma: string) => void;
}

export function MultiLangSentence({
  translations,
  alignmentGroups,
  selectedLanguages,
  languageNames,
  sentenceId,
  onWordClick,
}: MultiLangSentenceProps) {
  const t = useTranslations("multiLangSentence");
  const [playingLang, setPlayingLang] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const speechRate = useAppStore((s) => s.speechRate);

  const handlePlay = useCallback(async (lang: string) => {
    const text = translations[lang];
    if (!text) return;
    stopTTS();
    setPlayingLang(lang);
    try {
      await speak(text, lang, lang === "yue" ? sentenceId : undefined, speechRate);
    } finally {
      setPlayingLang(null);
    }
  }, [translations, sentenceId, speechRate]);

  const languageColumns = useMemo(
    () => selectedLanguages.filter((lang) => translations[lang]),
    [selectedLanguages, translations]
  );

  const wordsByLanguage = useMemo(() => {
    const result: Record<string, Array<{ groupId: number; text: string; lemma: string; role: GrammarRole }>> = {};
    for (const lang of languageColumns) {
      result[lang] = alignmentGroups
        .filter((g) => g.words[lang])
        .map((g) => ({ groupId: g.groupId, text: g.words[lang].text, lemma: g.words[lang].lemma ?? g.words[lang].text, role: g.role }));
    }
    return result;
  }, [alignmentGroups, languageColumns]);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-light)] overflow-x-auto">
      <table className="w-full min-w-[480px]">
        <thead>
          <tr className="border-b border-[var(--color-border-light)]">
            {languageColumns.map((lang, i) => (
              <th
                key={lang}
                className={`px-4 py-3 text-left text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] font-medium whitespace-nowrap ${
                  i > 0 ? "border-l border-[var(--color-border-light)]" : ""
                }`}
              >
                {languageNames[lang] || lang}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-[var(--color-border-light)]">
            {languageColumns.map((lang, i) => (
              <td
                key={lang}
                className={`px-4 py-4 text-[15px] leading-relaxed ${
                  i > 0 ? "border-l border-[var(--color-border-light)]" : ""
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="flex-1">{translations[lang]}</span>
                  {mounted && (
                    <button
                      onClick={() => handlePlay(lang)}
                      className={`shrink-0 text-[var(--color-text-light)] hover:text-[var(--color-accent)] transition-colors mt-0.5 ${playingLang === lang ? "animate-pulse text-[var(--color-accent)]" : ""}`}
                      aria-label={t("playAria", { lang: languageNames[lang] || lang })}
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 5.5h2.5L8 2.5v11L4.5 10.5H2a.5.5 0 01-.5-.5V6a.5.5 0 01.5-.5z" fill="currentColor" stroke="none" />
                        <path d="M10.5 5.5a3.5 3.5 0 010 5" />
                      </svg>
                    </button>
                  )}
                </div>
              </td>
            ))}
          </tr>
          <tr>
            {languageColumns.map((lang, i) => (
              <td
                key={lang}
                className={`px-4 py-3 ${
                  i > 0 ? "border-l border-[var(--color-border-light)]" : ""
                }`}
              >
                <div className="flex flex-wrap gap-1">
                  {wordsByLanguage[lang]?.map((word) => {
                    const colors = ROLE_COLORS[word.role] || ROLE_COLORS.particle;
                    return (
                      <CognateHighlight key={`${lang}-${word.groupId}`} groupId={word.groupId}>
                        <button
                          onClick={() => onWordClick?.(lang, word.groupId, word.text, word.lemma)}
                          className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[12px] cursor-pointer transition-all duration-150 hover:brightness-95"
                          style={{ background: colors.bg, color: colors.text }}
                        >
                          <span>{word.text}</span>
                          <span className="opacity-50 text-[9px] ml-0.5">
                            {ROLE_LABELS[word.role] || word.role}
                          </span>
                        </button>
                      </CognateHighlight>
                    );
                  })}
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
