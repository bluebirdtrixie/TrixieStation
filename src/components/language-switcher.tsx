"use client";

import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef } from "react";
import { routing } from "@/i18n/routing";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/types/catalog";

const localeCodes: Record<Locale, string> = {
  en: "EN",
  id: "ID",
  ja: "JA",
};

const localeFlags: Record<Locale, string> = {
  en: "🇺🇸",
  id: "🇮🇩",
  ja: "🇯🇵",
};

const languageOptionKeys: Record<
  Locale,
  "languageOptions.en" | "languageOptions.id" | "languageOptions.ja"
> = {
  en: "languageOptions.en",
  id: "languageOptions.id",
  ja: "languageOptions.ja",
};

function isLocale(value: string): value is Locale {
  return routing.locales.some((locale) => locale === value);
}

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("navigation");
  const router = useRouter();
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const radioName = useId();

  useEffect(() => {
    function closeOnOutsidePointer(event: PointerEvent) {
      if (
        menuRef.current &&
        event.target instanceof Node &&
        !menuRef.current.contains(event.target)
      ) {
        menuRef.current.open = false;
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && menuRef.current?.open) {
        menuRef.current.open = false;
        menuRef.current.querySelector("summary")?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function changeLanguage(value: string) {
    if (isLocale(value)) {
      if (menuRef.current) menuRef.current.open = false;
      router.replace(pathname, { locale: value });
    }
  }

  return (
    <details className="locale-switcher" ref={menuRef}>
      <summary
        aria-label={`${t("languageLabel")}: ${t(languageOptionKeys[locale])}`}
        className="locale-switcher-trigger"
      >
        <span aria-hidden="true">{localeFlags[locale]}</span>
        <span>{localeCodes[locale]}</span>
        <ChevronDown aria-hidden="true" size={14} />
      </summary>
      <fieldset className="locale-switcher-popover">
        <legend className="sr-only">{t("languageLabel")}</legend>
        {routing.locales.map((value) => (
          <label className="locale-switcher-option" key={value}>
            <input
              checked={locale === value}
              className="locale-switcher-radio"
              name={radioName}
              onChange={(event) => changeLanguage(event.currentTarget.value)}
              type="radio"
              value={value}
            />
            <span aria-hidden="true">{localeFlags[value]}</span>
            <span>{t(languageOptionKeys[value])}</span>
            {locale === value ? (
              <Check aria-hidden="true" className="locale-switcher-check" size={17} />
            ) : null}
          </label>
        ))}
      </fieldset>
    </details>
  );
}
