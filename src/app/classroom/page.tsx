"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Nav } from "@/components/layout/Nav";

const SCENE_IDS = [
  "greetings", "self-intro", "ordering-food", "shopping",
  "asking-directions", "family", "time", "weather", "hobbies", "farewell",
  "travel", "daily-routine", "emotions",
] as const;

export default function ClassroomPage() {
  const t = useTranslations("classroom");

  return (
    <div className="min-h-screen flex flex-col">
      <Nav variant="sub" title={t("pageTitle")} />

      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-8 animate-fade-in-up">
        <p className="text-[13px] text-[var(--color-text-light)] tracking-[0.15em] uppercase mb-4">
          Comparative Classroom
        </p>
        <h2 className="text-4xl mb-3" style={{ fontFamily: "var(--font-display)" }}>
          {t("heading")}
        </h2>
        <p className="text-[13px] text-[var(--color-text-muted)]">
          {t("subheading")}
        </p>
      </div>

      {/* Scene Grid */}
      <main className="flex-1 max-w-6xl mx-auto px-6 pb-20 w-full">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SCENE_IDS.map((sceneId, i) => (
            <Link
              key={sceneId}
              href={`/classroom/${sceneId}`}
              className={`group block border border-[var(--color-border-light)] rounded-[var(--radius-md)] p-5 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-bg)] transition-all duration-300 animate-fade-in-up stagger-${i + 2}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-base font-medium mb-0.5">{t(`scenes.${sceneId}.name`)}</h3>
                  <p className="text-[12px] text-[var(--color-text-light)] italic" style={{ fontFamily: "var(--font-display)" }}>
                    {t(`sceneNamesEn.${sceneId}`)}
                  </p>
                </div>
                <span className="text-[var(--color-text-light)] group-hover:text-[var(--color-accent)] group-hover:translate-x-1 transition-all duration-200 mt-1">
                  &rarr;
                </span>
              </div>
              <p className="text-[13px] text-[var(--color-text-muted)]">{t(`scenes.${sceneId}.desc`)}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
