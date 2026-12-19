"use client";

import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/types/catalog";

function isLocale(value: string): value is Locale {
  return routing.locales.some((locale) => locale === value);
}

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("navigation");
  const router = useRouter();
  const pathname = usePathname();

  function changeLanguage(value: string) {
    if (isLocale(value)) {
      router.replace(pathname, { locale: value });
    }
  }

  return (
    <label className="sr-only">
      {t("languageLabel")}
      <select
        aria-label={t("languageLabel")}
        className="locale-select"
        value={locale}
        onChange={(event) => changeLanguage(event.currentTarget.value)}
      >
        <option value="en">EN</option>
        <option value="id">ID</option>
        <option value="ja">JA</option>
      </select>
    </label>
  );
}
