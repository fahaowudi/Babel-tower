"use client";

import { useEffect, useState } from "react";
import { NextIntlClientProvider } from "next-intl";
import { useLocaleStore, type Locale } from "./locale-store";
import { useThemeStore } from "./theme-store";
import zhMessages from "@/messages/zh.json";
import enMessages from "@/messages/en.json";

const messages: Record<Locale, Record<string, unknown>> = {
  zh: zhMessages,
  en: enMessages,
};

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocaleStore((s) => s.locale);
  const theme = useThemeStore((s) => s.theme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const activeLocale = mounted ? locale : "zh";
  const activeTheme = mounted ? theme : "light";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", activeTheme);
  }, [activeTheme]);

  return (
    <NextIntlClientProvider locale={activeLocale} messages={messages[activeLocale]}>
      {children}
    </NextIntlClientProvider>
  );
}
