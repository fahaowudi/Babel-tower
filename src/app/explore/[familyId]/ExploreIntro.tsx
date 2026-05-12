"use client";

import { useTranslations } from "next-intl";

export function ExploreIntro({ familyId }: { familyId: string }) {
  const t = useTranslations("explore");
  return (
    <div className="mb-12 animate-fade-in-up">
      <p className="text-sm italic text-[var(--color-text-light)] mb-2" style={{ fontFamily: "var(--font-display)" }}>
        {t(`families.${familyId}.titleEn`)}
      </p>
      <p className="text-[13px] text-[var(--color-text-muted)] leading-relaxed max-w-xl">
        {t(`families.${familyId}.description`)}
      </p>
    </div>
  );
}
