"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { LanguageDetailCard } from "@/components/language/LanguageDetailCard";
import type { LanguageHistory } from "@/types/language";

interface ExploreClientProps {
  groupIds: string[];
  languageCodes: string[][];
  historyData: Record<string, LanguageHistory>;
}

export function ExploreClient({ groupIds, languageCodes, historyData }: ExploreClientProps) {
  const t = useTranslations("explore");
  const [selectedLangCode, setSelectedLangCode] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleLangClick = (code: string) => {
    if (historyData[code]) {
      setSelectedLangCode(code);
      setDetailOpen(true);
    }
  };

  const langNames = t.raw("languageNames") as Record<string, string>;

  return (
    <>
      {groupIds.map((groupId, gi) => (
        <div key={groupId} className={`mb-14 animate-fade-in-up stagger-${gi + 2}`}>
          <div className="flex items-baseline gap-3 mb-6">
            <h2 className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>
              {t(`groups.${groupId}.name`)}
            </h2>
            <span className="text-[13px] text-[var(--color-text-light)] italic" style={{ fontFamily: "var(--font-display)" }}>
              {t(`groups.${groupId}.nameEn`)}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {(languageCodes[gi] || []).map((code) => {
              const info = t.raw(`languageInfo.${code}`) as { name: string; native: string; wordOrder: string; feature: string; familyNote: string };
              const hasHistory = !!historyData[code];
              return (
                <div
                  key={code}
                  onClick={() => handleLangClick(code)}
                  className={`group border border-[var(--color-border-light)] rounded-[var(--radius-md)] p-5 transition-colors duration-200 ${
                    hasHistory
                      ? "cursor-pointer hover:border-[var(--color-border)] hover:bg-[var(--color-bg-warm)]"
                      : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-lg" style={{ fontFamily: "var(--font-display)" }}>
                        {info?.name ?? code}
                      </span>
                      <span className="text-sm text-[var(--color-text-muted)]">{info?.native ?? ""}</span>
                    </div>
                    {hasHistory && (
                      <span className="text-[10px] text-[var(--color-text-light)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 transition-all duration-200">
                        {t("clickForDetails")} &rarr;
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[var(--color-text-light)] mb-3">
                    {info?.familyNote ?? ""}
                  </p>
                  <div className="flex gap-1.5">
                    <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--color-bg-warm)] text-[var(--color-text-muted)]">
                      {info?.wordOrder ?? ""}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--color-bg-warm)] text-[var(--color-text-muted)]">
                      {info?.feature ?? ""}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <LanguageDetailCard
        language={
          selectedLangCode
            ? {
                code: selectedLangCode,
                name: (t.raw(`languageInfo.${selectedLangCode}`) as { name: string })?.name ?? selectedLangCode,
                native: (t.raw(`languageInfo.${selectedLangCode}`) as { native: string })?.native ?? "",
                familyNote: (t.raw(`languageInfo.${selectedLangCode}`) as { familyNote: string })?.familyNote ?? "",
                feature: (t.raw(`languageInfo.${selectedLangCode}`) as { feature: string })?.feature ?? "",
                wordOrder: (t.raw(`languageInfo.${selectedLangCode}`) as { wordOrder: string })?.wordOrder ?? "",
              }
            : { code: "", name: "", native: "", familyNote: "", feature: "", wordOrder: "" }
        }
        history={selectedLangCode ? historyData[selectedLangCode] : undefined}
        languageNames={langNames}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </>
  );
}
