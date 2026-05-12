"use client";

import { useTranslations } from "next-intl";
import { Nav } from "@/components/layout/Nav";
import { WordbookClient } from "./WordbookClient";

export default function WordbookPage() {
  const t = useTranslations("wordbook");

  return (
    <div className="min-h-screen flex flex-col">
      <Nav variant="sub" title={t("pageTitle")} />
      <WordbookClient />
    </div>
  );
}
