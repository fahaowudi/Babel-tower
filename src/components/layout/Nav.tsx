"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface NavProps {
  variant: "home" | "sub";
  title?: string;
  badge?: React.ReactNode;
}

export function Nav({ variant, title, badge }: NavProps) {
  const t = useTranslations("nav");

  return (
    <nav className="border-b border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {variant === "home" ? (
          <>
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-7 h-7 rounded-full border border-[var(--color-accent)] flex items-center justify-center group-hover:bg-[var(--color-accent)] transition-colors duration-300">
                <span className="text-[10px] font-medium text-[var(--color-accent)] group-hover:text-white transition-colors duration-300" style={{ fontFamily: "var(--font-display)" }}>B</span>
              </div>
              <span className="text-sm font-medium tracking-tight">{t("brand")}</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/classroom" className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-200">
                {t("classroom")}
              </Link>
              <Link href="/explore/sinosphere" className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-200">
                Explore
              </Link>
              <Link href="/wordbook" className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-200">
                {t("wordbook")}
              </Link>
              <ThemeSwitcher />
              <LanguageSwitcher />
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4 w-full">
            <Link href="/" className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors">
              &larr;
            </Link>
            <div className="flex items-center gap-2 flex-1">
              {badge}
              <h1 className="text-sm font-medium">{title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <ThemeSwitcher />
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
