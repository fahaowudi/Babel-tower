"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useTranslations } from "next-intl";
import { useLocaleStore } from "@/i18n/locale-store";
import type { LanguageHistory } from "@/types/language";

interface LanguageDetailCardProps {
  language: {
    code: string;
    name: string;
    native: string;
    familyNote: string;
    feature: string;
    wordOrder: string;
  };
  history?: LanguageHistory;
  languageNames: Record<string, string>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LanguageDetailCard({
  language,
  history,
  languageNames,
  open,
  onOpenChange,
}: LanguageDetailCardProps) {
  const t = useTranslations("languageDetail");
  const { locale } = useLocaleStore();
  const otherLocale = locale === "zh" ? "en" : "zh";

  const TYPE_LABELS: Record<string, string> = {
    influenced: t("influenceArrow"),
    borrowed_from: t("borrowedFromArrow"),
  };

  if (!history) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/20 backdrop-blur-[2px] data-[state=open]:animate-fade-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-xl max-h-[85vh] overflow-y-auto rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] p-6 shadow-lg border border-[var(--color-border-light)] focus:outline-none data-[state=open]:animate-slide-in">
          <Dialog.Title className="sr-only">
            {language.name} {language.native}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            {t("dialogDesc", { name: language.name })}
          </Dialog.Description>

          {/* Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl mb-1" style={{ fontFamily: "var(--font-display)" }}>
                  {language.name}
                </h3>
                <p className="text-[13px] text-[var(--color-text-muted)]">
                  {language.native}
                  <span className="mx-1.5 text-[var(--color-border)]">&middot;</span>
                  {language.familyNote}
                </p>
              </div>
              <Dialog.Close className="text-[var(--color-text-light)] hover:text-[var(--color-text)] transition-colors p-1">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l12 12M13 1L1 13" />
                </svg>
              </Dialog.Close>
            </div>
            <div className="flex gap-1.5 mt-2">
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--color-bg-warm)] text-[var(--color-text-muted)]">
                {language.wordOrder}
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--color-bg-warm)] text-[var(--color-text-muted)]">
                {language.feature}
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {/* Summary */}
            {history.summary[locale] && (
              <div>
                <h4 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-2">{t("summary")}</h4>
                <p className="text-[13px] text-[var(--color-text-muted)] leading-relaxed">
                  {history.summary[locale]}
                </p>
                {history.summary[otherLocale] && (
                  <details className="mt-2">
                    <summary className="text-[11px] text-[var(--color-text-light)] cursor-pointer hover:text-[var(--color-text-muted)] transition-colors">
                      {t("otherLanguage")}
                    </summary>
                    <p className="text-[12px] text-[var(--color-text-light)] leading-relaxed mt-1.5">
                      {history.summary[otherLocale]}
                    </p>
                  </details>
                )}
              </div>
            )}

            {/* Timeline */}
            {history.timeline.length > 0 && (
              <div>
                <h4 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-3">{t("timeline")}</h4>
                <div className="relative pl-5 border-l border-[var(--color-border-light)] space-y-4">
                  {history.timeline.map((item, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-[var(--color-accent)]" />
                      <p className="text-[11px] text-[var(--color-text-light)] mb-0.5 font-medium">{item.period}</p>
                      <p className="text-[13px] leading-relaxed">{item.event[locale]}</p>
                      {item.event[otherLocale] && (
                        <p className="text-[11px] text-[var(--color-text-light)] mt-0.5 italic">{item.event[otherLocale]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notable Features */}
            {history.notableFeatures.length > 0 && (
              <div>
                <h4 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-3">{t("features")}</h4>
                <div className="space-y-2.5">
                  {history.notableFeatures.map((feat, i) => (
                    <div key={i} className="rounded-[var(--radius-md)] border border-[var(--color-border-light)] p-3">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-[13px] font-medium">{feat.name[locale]}</span>
                        {feat.name[otherLocale] && (
                          <span className="text-[11px] text-[var(--color-text-light)]">{feat.name[otherLocale]}</span>
                        )}
                      </div>
                      <p className="text-[12px] text-[var(--color-text-muted)] leading-relaxed">{feat.description[locale]}</p>
                      {feat.description[otherLocale] && (
                        <p className="text-[11px] text-[var(--color-text-light)] leading-relaxed mt-1">{feat.description[otherLocale]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Influences */}
            {history.influences.length > 0 && (
              <div>
                <h4 className="text-[11px] tracking-[0.1em] uppercase text-[var(--color-text-light)] mb-3">{t("influences")}</h4>
                <div className="space-y-3">
                  {history.influences.map((inf, i) => (
                    <div key={i} className="rounded-[var(--radius-md)] border border-[var(--color-border-light)] p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[13px] font-medium">
                          {languageNames[inf.language] || inf.language}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] font-medium">
                          {TYPE_LABELS[inf.type] || inf.type}
                        </span>
                      </div>
                      {inf.examples.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {inf.examples.map((ex, j) => (
                            <span
                              key={j}
                              className="text-[12px] px-2 py-0.5 rounded-full bg-[var(--color-bg-warm)] text-[var(--color-text-muted)]"
                            >
                              {ex}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
