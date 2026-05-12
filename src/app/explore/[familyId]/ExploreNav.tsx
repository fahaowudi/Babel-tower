"use client";

import { useTranslations } from "next-intl";
import { Nav } from "@/components/layout/Nav";

export function ExploreNav({ familyId }: { familyId: string }) {
  const t = useTranslations("explore");
  const title = t(`families.${familyId}.title`);
  const badge = t(`families.${familyId}.badge`);
  return (
    <Nav
      variant="sub"
      title={title}
      badge={
        <span className="text-[11px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full border border-[var(--color-accent)] text-[var(--color-accent)]">
          {badge}
        </span>
      }
    />
  );
}
