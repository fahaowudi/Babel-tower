"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import type { Word, CognateGroup } from "@/types/word";
import type { RelationType } from "@/types/language";
import { speak } from "@/lib/tts";
import { useTranslations } from "next-intl";
import { useAppStore } from "@/lib/store";

const RELATION_COLORS: Record<RelationType, string> = {
  cognate: "#4F7942",
  borrowed: "#B8860B",
  uncertain: "#9CA3AF",
};

interface WordCardProps {
  word: Word | null;
  cognateGroup: CognateGroup | null;
  cognateWords: Array<{ languageCode: string; word: Word }>;
  languageNames: Record<string, string>;
  clickedText?: { languageCode: string; text: string; lemma: string } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBookmark?: (wordId: string, languageCode: string) => void;
  nativeLanguage?: string;
  targetLanguages?: string[];
}

export function WordCard({
  word,
  cognateGroup,
  cognateWords,
  languageNames,
  clickedText,
  open,
  onOpenChange,
  onBookmark,
  nativeLanguage,
  targetLanguages = [],
}: WordCardProps) {
  const t = useTranslations("wordCard");
  const [playing, setPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const displayText = word?.writtenForms[0]?.text ?? clickedText?.text ?? "";
  const wordLang = word?.languageCode ?? clickedText?.languageCode ?? "";
  const speechRate = useAppStore((s) => s.speechRate);

  const [bookmarked, setBookmarked] = useState(false);

  const handleBookmarkClick = useCallback(() => {
    if (!word) return;
    onBookmark?.(word.id, word.languageCode);
    setBookmarked(true);
    setTimeout(() => setBookmarked(false), 1500);
  }, [word, onBookmark]);

  const sortedGlossEntries = useMemo(() => {
    const gloss = word?.meanings[0]?.gloss;
    if (!gloss) return { primary: [], other: [] };
    const entries = Object.entries(gloss) as [string, string][];
    const priorityLangs = [nativeLanguage, word?.languageCode, ...targetLanguages].filter(Boolean) as string[];
    const primary = entries.filter(([l]) => priorityLangs.includes(l));
    const other = entries.filter(([l]) => !priorityLangs.includes(l));
    return { primary, other };
  }, [word, nativeLanguage, targetLanguages]);

  const playText = useCallback(async () => {
    if (!wordLang || !displayText) return;
    setPlaying(true);
    try {
      await speak(displayText, wordLang, word?.id, speechRate);
    } finally {
      setPlaying(false);
    }
  }, [displayText, wordLang, word?.id, speechRate]);

  if (!displayText) return null;

  const primaryForm = word?.writtenForms[0];
  const relation = cognateGroup
    ? { label: t(`relationTypes.${cognateGroup.confidence}`), color: RELATION_COLORS[cognateGroup.confidence] }
    : null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/20 backdrop-blur-[2px] data-[state=open]:animate-fade-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-md max-h-[85vh] overflow-y-auto rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] p-6 shadow-lg border border-[var(--color-border-light)] focus:outline-none data-[state=open]:animate-slide-in sm:max-w-md max-w-[calc(100vw-2rem)]">
          <Dialog.Title className="sr-only">
            {t("dialogTitle", { word: primaryForm?.text ?? "" })}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            {t("dialogDesc", { word: primaryForm?.text ?? "" })}
          </Dialog.Description>

          {/* Header */}
          <div className="mb-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>
                    {primaryForm?.text}
                  </h3>
                  {mounted && wordLang && (
                    <button
                      onClick={playText}
                      className={`text-[var(--color-text-light)] hover:text-[var(--color-accent)] transition-colors p-1 ${playing ? "animate-pulse" : ""}`}
                      aria-label={t("playAria")}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                        {playing ? (
                          <>
                            <rect x="3" y="3" width="3" height="10" rx="0.5" fill="currentColor" stroke="none" />
                            <rect x="10" y="3" width="3" height="10" rx="0.5" fill="currentColor" stroke="none" />
                          </>
                        ) : (
                          <>
                            <path d="M2 5.5h2.5L8 2.5v11L4.5 10.5H2a.5.5 0 01-.5-.5V6a.5.5 0 01.5-.5z" fill="currentColor" stroke="none" />
                            <path d="M10.5 5.5a3.5 3.5 0 010 5" />
                            <path d="M12 3.5a6 6 0 010 9" />
                          </>
                        )}
                      </svg>
                    </button>
                  )}
                </div>
                {primaryForm?.romanization && (
                  <p className="text-[13px] text-[var(--color-text-muted)]">
                    {primaryForm.romanization}
                  </p>
                )}
                {word?.pronunciation.ipa && (
                  <p className="text-[12px] text-[var(--color-text-light)] font-mono mt-0.5">
                    /{word.pronunciation.ipa}/
                  </p>
                )}
                {!word && clickedText && (
                  <p className="text-[12px] text-[var(--color-text-light)] mt-1">
                    {languageNames[clickedText.languageCode] || clickedText.languageCode}
                    {clickedText.lemma !== clickedText.text && (
                      <span className="ml-1.5">&middot; {t("formLabel", { lemma: clickedText.lemma })}</span>
                    )}
                  </p>
                )}
              </div>
              <Dialog.Close className="text-[var(--color-text-light)] hover:text-[var(--color-text)] transition-colors p-1">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l12 12M13 1L1 13" />
                </svg>
              </Dialog.Close>
            </div>
            <div className="flex gap-1.5 mt-2">
              {word?.partOfSpeech.map((pos) => (
                <span key={pos} className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--color-bg-warm)] text-[var(--color-text-muted)]">
                  {pos}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {!word && (
              <p className="text-[13px] text-[var(--color-text-light)] italic">
                {t("underConstruction")}
              </p>
            )}
            {/* Meanings */}
            {word?.meanings[0]?.gloss && (
              <div>
                <h4 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-2">{t("meanings")}</h4>
                <div className="space-y-0.5">
                  {sortedGlossEntries.primary.map(([lang, gloss]) => (
                    <p key={lang} className="text-[13px]">
                      <span className="text-[var(--color-text-light)]">{languageNames[lang] || lang}</span>
                      <span className="mx-1.5 text-[var(--color-border)]">&middot;</span>
                      <span>{gloss}</span>
                    </p>
                  ))}
                </div>
                {sortedGlossEntries.other.length > 0 && (
                  <details className="mt-1.5">
                    <summary className="text-[12px] text-[var(--color-text-light)] cursor-pointer hover:text-[var(--color-text-muted)]">
                      {t("moreLanguages", { count: sortedGlossEntries.other.length })}
                    </summary>
                    <div className="space-y-0.5 mt-1.5">
                      {sortedGlossEntries.other.map(([lang, gloss]) => (
                        <p key={lang} className="text-[13px]">
                          <span className="text-[var(--color-text-light)]">{languageNames[lang] || lang}</span>
                          <span className="mx-1.5 text-[var(--color-border)]">&middot;</span>
                          <span>{gloss}</span>
                        </p>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            )}

            {/* Etymology */}
            {(word?.etymology?.protoForms?.length ?? 0) > 0 && (
              <div>
                <h4 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-2">{t("etymology")}</h4>
                <div className="flex items-center gap-1.5 flex-wrap text-[13px]">
                  {word!.etymology.protoForms.map((pf, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                      <span className="text-[var(--color-text-light)] text-[11px]">{pf.language}</span>
                      <span className="font-medium" style={{ fontFamily: "var(--font-display)" }}>{pf.form}</span>
                      {i < word!.etymology.protoForms.length - 1 && (
                        <span className="text-[var(--color-border)]">&rarr;</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Relation type */}
            {relation && (
              <div>
                <h4 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-2">{t("relationType")}</h4>
                <span
                  className="text-[12px] px-2.5 py-1 rounded-full"
                  style={{ background: `${relation.color}12`, color: relation.color }}
                >
                  {relation.label}
                </span>
              </div>
            )}

            {/* Cognate words */}
            {cognateWords.length > 0 && (
              <div>
                <h4 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-2">{t("crossLanguage")}</h4>
                <div className="space-y-1.5">
                  {cognateWords.map(({ languageCode, word: cw }) => (
                    <div key={cw.id} className="flex items-center gap-3 text-[13px]">
                      <span className="text-[var(--color-text-light)] w-16 text-[12px]">
                        {languageNames[languageCode] || languageCode}
                      </span>
                      <span className="font-medium" style={{ fontFamily: "var(--font-display)", fontSize: "15px" }}>
                        {cw.writtenForms[0]?.text}
                      </span>
                      {cw.writtenForms[0]?.romanization && (
                        <span className="text-[var(--color-text-light)] text-[12px]">
                          {cw.writtenForms[0].romanization}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bookmark */}
            {onBookmark && word && (
              <button
                onClick={handleBookmarkClick}
                className={`w-full mt-3 py-2.5 rounded-[var(--radius-md)] border text-[13px] font-medium transition-all duration-300 ${
                  bookmarked
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white scale-[0.97]"
                    : "border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white"
                }`}
              >
                {bookmarked ? "✓" : t("bookmark")}
              </button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
