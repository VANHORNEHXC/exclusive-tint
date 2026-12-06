"use client";

import { useLocale } from "@/context/LocaleContext";

export function LanguageSwitcher() {
  const { locale, toggleLocale } = useLocale();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={locale === "es" ? "Switch to English" : "Cambiar a español"}
      className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-line px-3 text-xs font-medium text-muted transition-colors duration-150 ease-out hover:border-line-strong hover:text-ink"
    >
      {locale === "es" ? "EN" : "ES"}
    </button>
  );
}
