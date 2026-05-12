"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Nav } from "@/components/layout/Nav";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const LANGUAGE_GROUPS = [
  {
    id: "sinosphere",
    accent: "#B8860B",
    languages: [
      { code: "zh", native: "中文", script: "汉字" },
      { code: "yue", native: "粵語", script: "繁體字/粵拼" },
      { code: "ja", native: "日本語", script: "假名/汉字" },
      { code: "ko", native: "한국어", script: "韩文" },
      { code: "vi", native: "Tiếng Việt", script: "国语字" },
    ],
  },
  {
    id: "indo-european",
    accent: "#4F7942",
    languages: [
      { code: "en", native: "English", script: "Latin" },
      { code: "de", native: "Deutsch", script: "Latin" },
      { code: "fr", native: "Français", script: "Latin" },
      { code: "es", native: "Español", script: "Latin" },
    ],
  },
] as const;

const FAMILY_KEYS = ["sinosphere", "indoEuropean"] as const;

const CONCEPT_CARDS = [
  { key: "cognate", color: "#4F7942" },
  { key: "borrowed", color: "#B8860B" },
  { key: "grammar", color: "#78716C" },
] as const;

const FEATURE_LIST = ["scenes", "tts", "wordcard", "wordbook"] as const;

const SINOSPHERE_LANGS = ["zh", "yue", "ja", "ko", "vi"] as const;
const INDO_EURO_LANGS = ["en", "de", "fr", "es"] as const;

export default function Home() {
  const t = useTranslations("home");
  const tl = useTranslations("landing");
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col">
      <Nav variant="home" />

      {/* ===== Section 1: Hero ===== */}
      <section className="flex-1 flex flex-col justify-center px-6 py-24 md:py-32">
        <div className="max-w-6xl mx-auto w-full">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="w-8 h-px bg-[var(--color-accent)] mb-6 animate-fade-in" />
            <p className="text-[11px] text-[var(--color-text-light)] tracking-[0.2em] uppercase mb-6">
              {t("heroLabel")}
            </p>
            <h1
              className="text-6xl md:text-7xl lg:text-8xl mb-3"
              style={{ fontFamily: "var(--font-display)", fontWeight: 400, letterSpacing: "-0.03em" }}
            >
              {t("heroTitle")}
            </h1>
            <p
              className="text-sm italic text-[var(--color-text-light)] mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t("heroLatin")}
            </p>
            <p className="text-base text-[var(--color-text-muted)] leading-relaxed max-w-md mb-10">
              {t("heroDescription")}
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <Link
                href="/classroom"
                className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white transition-all duration-300"
              >
                {t("ctaButton")}
                <span className="text-base">&rarr;</span>
              </Link>
            </div>
          </div>
          {/* Scroll hint */}
          <div className="mt-16 animate-bounce-slow text-[var(--color-text-light)]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M10 4v12M4 10l6 6 6-6" />
            </svg>
          </div>
        </div>
      </section>

      {/* ===== Section 2: Concept ===== */}
      <section className="px-6 py-24 reveal">
        <div className="max-w-6xl mx-auto">
          <p className="text-[11px] text-[var(--color-text-light)] tracking-[0.15em] uppercase mb-3">
            {tl("concept.label")}
          </p>
          <h2 className="text-3xl md:text-4xl mb-3" style={{ fontFamily: "var(--font-display)" }}>
            {tl("concept.title")}
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed max-w-lg mb-12">
            {tl("concept.subtitle")}
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {CONCEPT_CARDS.map((card, i) => (
              <div
                key={card.key}
                className={`border border-[var(--color-border)] rounded-[var(--radius-lg)] p-6 bg-[var(--color-bg-card)] animate-fade-in-up stagger-${i + 1}`}
              >
                <div
                  className="w-2 h-2 rounded-full mb-4"
                  style={{ background: card.color }}
                />
                <h3 className="text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  {tl(`concept.${card.key}.title`)}
                </h3>
                <p className="text-[13px] text-[var(--color-text-muted)] leading-relaxed">
                  {tl(`concept.${card.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 3: Showcase ===== */}
      <section className="px-6 py-24 reveal">
        <div className="max-w-6xl mx-auto">
          <p className="text-[11px] text-[var(--color-text-light)] tracking-[0.15em] uppercase mb-3">
            {tl("showcase.label")}
          </p>
          <h2 className="text-3xl md:text-4xl mb-3" style={{ fontFamily: "var(--font-display)" }}>
            {tl("showcase.title")}
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed max-w-lg mb-12">
            {tl("showcase.subtitle")}
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Sinosphere */}
            <div className="border border-[var(--color-border)] rounded-[var(--radius-lg)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <span
                  className="text-[11px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full border"
                  style={{ borderColor: "#B8860B", color: "#B8860B" }}
                >
                  {tl("showcase.sinosphereLabel")}
                </span>
              </div>
              <div className="space-y-3">
                {SINOSPHERE_LANGS.map((code) => {
                  const text = tl(`showcase.greetings.${code}.text`);
                  const roman = tl(`showcase.greetings.${code}.roman`);
                  const name = t(`languageNames.${code}`);
                  return (
                    <div key={code} className="flex items-center justify-between">
                      <span className="text-[13px] text-[var(--color-text-light)] w-16">{name}</span>
                      <span
                        className="text-xl font-medium flex-1 text-center"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {text}
                      </span>
                      <span className="text-[12px] text-[var(--color-text-light)] w-24 text-right font-mono">
                        {roman}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Indo-European */}
            <div className="border border-[var(--color-border)] rounded-[var(--radius-lg)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <span
                  className="text-[11px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full border"
                  style={{ borderColor: "#4F7942", color: "#4F7942" }}
                >
                  {tl("showcase.indoEuropeanLabel")}
                </span>
              </div>
              <div className="space-y-3">
                {INDO_EURO_LANGS.map((code) => {
                  const text = tl(`showcase.greetings.${code}.text`);
                  const roman = tl(`showcase.greetings.${code}.roman`);
                  const name = t(`languageNames.${code}`);
                  return (
                    <div key={code} className="flex items-center justify-between">
                      <span className="text-[13px] text-[var(--color-text-light)] w-16">{name}</span>
                      <span
                        className="text-xl font-medium flex-1 text-center"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {text}
                      </span>
                      <span className="text-[12px] text-[var(--color-text-light)] w-24 text-right font-mono">
                        {roman}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 4: Features ===== */}
      <section className="px-6 py-24 reveal">
        <div className="max-w-6xl mx-auto">
          <p className="text-[11px] text-[var(--color-text-light)] tracking-[0.15em] uppercase mb-3">
            {tl("features.label")}
          </p>
          <h2 className="text-3xl md:text-4xl mb-12" style={{ fontFamily: "var(--font-display)" }}>
            {tl("features.title")}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {FEATURE_LIST.map((key, i) => (
              <div
                key={key}
                className={`flex gap-4 border border-[var(--color-border)] rounded-[var(--radius-lg)] p-6 bg-[var(--color-bg-card)] animate-fade-in-up stagger-${i + 1}`}
              >
                <div className="w-1 rounded-full bg-[var(--color-accent)] shrink-0" />
                <div>
                  <h3 className="text-base mb-1.5" style={{ fontFamily: "var(--font-display)" }}>
                    {tl(`features.${key}.title`)}
                  </h3>
                  <p className="text-[13px] text-[var(--color-text-muted)] leading-relaxed">
                    {tl(`features.${key}.desc`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 5: Language Groups ===== */}
      <section className="px-6 pb-24 reveal">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-4">
            {LANGUAGE_GROUPS.map((group, i) => {
              const key = FAMILY_KEYS[i];
              return (
                <Link
                  key={group.id}
                  href={`/explore/${group.id}`}
                  className={`group block border border-[var(--color-border)] rounded-[var(--radius-lg)] p-8 bg-[var(--color-bg-card)] hover:border-[var(--color-text-light)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 animate-fade-in-up stagger-${i + 3}`}
                >
                  <div className="flex items-center gap-2 mb-5">
                    <span
                      className="text-[11px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full border"
                      style={{ borderColor: group.accent, color: group.accent }}
                    >
                      {t(`${key}.badge`)}
                    </span>
                    <span className="text-[11px] text-[var(--color-text-light)]">
                      {t(`${key}.relation`)}
                    </span>
                  </div>

                  <h2 className="text-3xl mb-1" style={{ fontFamily: "var(--font-display)" }}>
                    {t(`${key}.title`)}
                  </h2>
                  <p className="text-[13px] text-[var(--color-text-muted)] leading-relaxed mb-6">
                    {t(`${key}.description`)}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {group.languages.map((lang) => (
                      <span
                        key={lang.code}
                        className="text-[12px] px-2.5 py-1 rounded-full bg-[var(--color-bg-warm)] text-[var(--color-text-muted)]"
                      >
                        {t(`languageNames.${lang.code}`)}{" "}
                        <span className="text-[var(--color-text-light)]">{lang.native}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-[var(--color-border-light)] flex items-center justify-between">
                    <span className="text-[12px] text-[var(--color-text-light)]">
                      {t(`${key}.langCount`, { count: group.languages.length })}
                    </span>
                    <span className="text-[var(--color-text-light)] group-hover:text-[var(--color-accent)] group-hover:translate-x-1 transition-all duration-200">
                      &rarr;
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Section 6: CTA ===== */}
      <section className="px-6 py-24 reveal">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-3" style={{ fontFamily: "var(--font-display)" }}>
            {tl("cta.title")}
          </h2>
          <p className="text-[var(--color-text-muted)] mb-10">
            {tl("cta.description")}
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/classroom"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-[var(--radius-md)] bg-[var(--color-accent)] text-white hover:opacity-90 transition-all duration-300"
            >
              {tl("cta.button")}
              <span className="text-base">&rarr;</span>
            </Link>
            <Link
              href="/explore/sinosphere"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-[var(--radius-md)] border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white transition-all duration-300"
            >
              {tl("cta.explore")}
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-[var(--color-border)] px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-[var(--color-text-light)]">
          <span>{t("footer")}</span>
          <div className="flex items-center gap-6">
            <Link href="/classroom" className="hover:text-[var(--color-text-muted)] transition-colors">
              {t("ctaButton")}
            </Link>
            <Link href="/wordbook" className="hover:text-[var(--color-text-muted)] transition-colors">
              单词本
            </Link>
            <a
              href="https://github.com/fahaowudi/Babel-tower"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-text-muted)] transition-colors"
            >
              GitHub
            </a>
            <span>v0.1.0 MVP</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
