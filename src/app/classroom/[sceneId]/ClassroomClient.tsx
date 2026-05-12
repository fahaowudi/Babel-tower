"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { MultiLangSentence } from "@/components/language/MultiLangSentence";
import { WordCard } from "@/components/language/WordCard";
import { useAppStore } from "@/lib/store";
import { useWordbookStore } from "@/lib/wordbook-store";
import type { AlignedResult } from "@/lib/language-engine/types";
import type { Word, CognateGroup } from "@/types/word";
import type { Sentence, AlignmentGroup } from "@/types/lesson";

interface LanguageInfo {
  code: string;
  nativeName: string;
  name: Record<string, string>;
  familyId: string;
  groupId: string;
}

function filterGroups(groups: AlignmentGroup[], languages: string[]): AlignmentGroup[] {
  return groups.map((group) => {
    const filteredWords: Record<string, { text: string; lemma?: string }> = {};
    for (const lang of languages) {
      if (group.words[lang]) filteredWords[lang] = group.words[lang];
    }
    return { ...group, words: filteredWords };
  });
}

async function fetchStaticData() {
  const [wordsMap, sentencesMap, cognateGroups, languagesMap] = await Promise.all([
    fetch("/data/words.json").then((r) => r.json() as Promise<Record<string, Word[]>>),
    fetch("/data/sentences.json").then((r) => r.json() as Promise<Record<string, Sentence[]>>),
    fetch("/data/cognate-groups.json").then((r) => r.json() as Promise<CognateGroup[]>),
    fetch("/data/languages.json").then((r) => r.json() as Promise<Record<string, LanguageInfo>>),
  ]);
  return { wordsMap, sentencesMap, cognateGroups, languagesMap };
}

interface ClassroomClientProps {
  sceneId: string;
}

export function ClassroomClient({ sceneId }: ClassroomClientProps) {
  const t = useTranslations("classroom");
  const { nativeLanguage, targetLanguages, speechRate, setSpeechRate } = useAppStore();
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [selectedCognate, setSelectedCognate] = useState<CognateGroup | null>(null);
  const [cognateWords, setCognateWords] = useState<Array<{ languageCode: string; word: Word }>>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [clickedText, setClickedText] = useState<{ languageCode: string; text: string; lemma: string } | null>(null);

  // Static data loading
  const [data, setData] = useState<{
    wordsMap: Record<string, Word[]>;
    sentencesMap: Record<string, Sentence[]>;
    cognateGroups: CognateGroup[];
    languagesMap: Record<string, LanguageInfo>;
  } | null>(null);

  useEffect(() => {
    fetchStaticData().then(setData);
  }, []);

  const allWords = data?.wordsMap ?? {};
  const rawSentences = data?.sentencesMap?.[sceneId] ?? [];
  const cognateGroups = data?.cognateGroups ?? [];
  const languagesMap = data?.languagesMap ?? {};

  const languageNames = useMemo(() => {
    const map: Record<string, string> = {};
    for (const [code, info] of Object.entries(languagesMap)) {
      map[code] = info.nativeName;
    }
    return map;
  }, [languagesMap]);

  const languageOptions = useMemo(() => {
    return Object.values(languagesMap).map((info) => ({
      code: info.code,
      name: info.name.zh || info.nativeName,
      native: info.nativeName,
      family: info.familyId,
    }));
  }, [languagesMap]);

  const selectedLanguages = useMemo(
    () => [nativeLanguage, ...targetLanguages].filter(Boolean),
    [nativeLanguage, targetLanguages]
  );

  const sentences: AlignedResult[] = useMemo(
    () =>
      rawSentences.map((sentence) => ({
        sentence,
        selectedLanguages,
        alignmentGroups: filterGroups(sentence.alignmentGroups, selectedLanguages),
      })),
    [rawSentences, selectedLanguages]
  );

  const wordLookup = useMemo(() => {
    const map = new Map<string, Map<string, Word>>();
    for (const [lang, words] of Object.entries(allWords)) {
      const inner = new Map<string, Word>();
      for (const w of words) {
        for (const form of w.writtenForms) {
          if (!inner.has(form.text)) inner.set(form.text, w);
          const lower = form.text.toLowerCase();
          if (!inner.has(lower)) inner.set(lower, w);
        }
      }
      map.set(lang, inner);
    }
    return map;
  }, [allWords]);

  const cognateLookup = useMemo(() => {
    const byId = new Map<string, CognateGroup>();
    for (const cg of cognateGroups) byId.set(cg.id, cg);
    return byId;
  }, [cognateGroups]);

  const wordByIdLookup = useMemo(() => {
    const map = new Map<string, Word>();
    for (const words of Object.values(allWords)) {
      for (const w of words) map.set(w.id, w);
    }
    return map;
  }, [allWords]);

  const handleBookmark = useCallback((wordId: string, languageCode: string) => {
    const word = wordByIdLookup.get(wordId);
    if (!word) return;
    useWordbookStore.getState().addEntry({
      wordId,
      languageCode,
      text: word.writtenForms[0]?.text ?? "",
      romanization: word.writtenForms[0]?.romanization ?? "",
      gloss: word.meanings[0]?.gloss[nativeLanguage] ?? "",
    });
  }, [wordByIdLookup, nativeLanguage]);

  const handleWordClick = (languageCode: string, _groupId: number, wordText: string, lemma: string) => {
    const langMap = wordLookup.get(languageCode);
    const word = langMap?.get(wordText) ?? langMap?.get(wordText.toLowerCase())
      ?? langMap?.get(lemma) ?? langMap?.get(lemma.toLowerCase()) ?? null;

    if (word) {
      const cgId = word.etymology?.cognateGroupId;
      const cg = cgId ? cognateLookup.get(cgId) ?? null : null;
      const related: Array<{ languageCode: string; word: Word }> = [];
      if (cg) {
        for (const ref of cg.words) {
          if (ref.languageCode === languageCode && ref.wordId === word.id) continue;
          const langWords = allWords[ref.languageCode];
          const found = langWords?.find((w) => w.id === ref.wordId);
          if (found) related.push({ languageCode: ref.languageCode, word: found });
        }
      }
      setSelectedWord(word);
      setSelectedCognate(cg);
      setCognateWords(related);
    } else {
      setSelectedWord(null);
      setSelectedCognate(null);
      setCognateWords([]);
    }
    setClickedText({ languageCode, text: wordText, lemma });
    setDialogOpen(true);
  };

  // Loading state
  if (!mounted || !data) {
    return (
      <div className="space-y-6">
        <div className="flex gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton w-16 h-7 rounded-full" />
          ))}
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <div className="skeleton h-3 w-8" />
            <div className="skeleton h-10 w-full" />
            <div className="skeleton h-10 w-4/5" />
          </div>
        ))}
      </div>
    );
  }

  if (rawSentences.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <p className="text-lg mb-2 text-[var(--color-text-muted)]" style={{ fontFamily: "var(--font-display)" }}>
          {t("pageTitle")}
        </p>
        <p className="text-[13px] text-[var(--color-text-light)]">
          该场景的内容正在制作中
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Language Selector */}
      <div className="flex items-center gap-3 flex-wrap animate-fade-in-up">
        <span className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)]">{t("showLanguages")}</span>
        {languageOptions.map((lang) => {
          const isActive = selectedLanguages.includes(lang.code);
          return (
            <button
              key={lang.code}
              onClick={() => {
                const store = useAppStore.getState();
                if (lang.code === store.nativeLanguage) return;
                if (isActive) {
                  store.removeTargetLanguage(lang.code);
                } else {
                  store.addTargetLanguage(lang.code);
                }
              }}
              className={`text-[12px] px-2.5 py-1 rounded-full border transition-all duration-200 ${
                isActive
                  ? "border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent-bg)]"
                  : "border-[var(--color-border-light)] text-[var(--color-text-light)] hover:border-[var(--color-text-light)]"
              }`}
            >
              {lang.native}
            </button>
          );
        })}
        <span className="text-[var(--color-border)] mx-1">|</span>
        <span className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)]">{t("speed")}</span>
        {[0.6, 1.0, 1.4].map((r) => (
          <button
            key={r}
            onClick={() => setSpeechRate(r)}
            className={`text-[12px] px-2.5 py-1 rounded-full border transition-all duration-200 ${
              speechRate === r
                ? "border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent-bg)]"
                : "border-[var(--color-border-light)] text-[var(--color-text-light)] hover:border-[var(--color-text-light)]"
            }`}
          >
            {r === 0.6 ? "0.6×" : r === 1.0 ? "1×" : "1.4×"}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between animate-fade-in-up stagger-2">
        <p className="text-[13px] text-[var(--color-text-muted)]">
          {t("clickHint")}
        </p>
        <div className="flex gap-1.5">
          {["S", "O", "V", "P"].map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-bg-warm)] text-[var(--color-text-light)]">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Sentences */}
      {sentences.map((result, index) => (
        <div key={result.sentence.id} className={`animate-fade-in-up stagger-${Math.min(index + 2, 10)}`}>
          <div className="text-[11px] text-[var(--color-text-light)] tracking-[0.1em] uppercase mb-2">
            {index + 1}
          </div>
          <MultiLangSentence
            translations={result.sentence.translations}
            alignmentGroups={result.alignmentGroups}
            selectedLanguages={result.selectedLanguages}
            languageNames={languageNames}
            sentenceId={result.sentence.id}
            onWordClick={handleWordClick}
          />
        </div>
      ))}

      <WordCard
        word={selectedWord}
        cognateGroup={selectedCognate}
        cognateWords={cognateWords}
        languageNames={languageNames}
        clickedText={clickedText}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onBookmark={handleBookmark}
        nativeLanguage={nativeLanguage}
        targetLanguages={targetLanguages}
      />
    </div>
  );
}
