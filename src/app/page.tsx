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

export default function Home() {
  const t = useTranslations("home");
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col">
      <Nav variant="home" />

      {/* Hero */}
      <section className="flex-1 flex flex-col justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="w-8 h-px bg-[var(--color-accent)] mb-6 animate-fade-in" />
            <p className="text-[11px] text-[var(--color-text-light)] tracking-[0.2em] uppercase mb-6">
              {t("heroLabel")}
            </p>
            <h1 className="text-6xl md:text-7xl lg:text-8xl mb-3" style={{ fontFamily: "var(--font-display)", fontWeight: 400, letterSpacing: "-0.03em" }}>
              {t("heroTitle")}
            </h1>
            <p className="text-sm italic text-[var(--color-text-light)] mb-6" style={{ fontFamily: "var(--font-display)" }}>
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
        </div>
      </section>

      {/* Language Groups */}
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

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] px-6 py-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-[12px] text-[var(--color-text-light)]">
          <span>{t("footer")}</span>
          <span>v0.1.0 MVP</span>
        </div>
      </footer>
    </div>
  );
}
