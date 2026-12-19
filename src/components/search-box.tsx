"use client";

import Image from "next/image";
import { ArrowUpRight, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { getLocalizedText, searchCatalog } from "@/lib/catalog";
import { shouldFocusSearch } from "@/lib/search-shortcut";
import { searchEntries } from "@/lib/search-data";
import type { CatalogCategory } from "@/types/catalog";

const categoryRoutes: Record<CatalogCategory, string> = {
  recipes: "/recipes",
  fish: "/animals",
  bugs: "/animals",
  "shore-dwellers": "/animals",
  items: "/items",
  furniture: "/furniture",
  neighbors: "/neighbors",
  codes: "/codes",
};

function getCategoryKey(category: CatalogCategory) {
  if (category === "fish" || category === "bugs" || category === "shore-dwellers") {
    return "animals";
  }
  return category;
}

export function SearchBox() {
  const locale = useLocale();
  const t = useTranslations("home");
  const tNavigation = useTranslations("navigation");
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => searchCatalog(searchEntries, query, 6),
    [query],
  );
  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target;
      const targetIsEditable =
        target instanceof HTMLElement &&
        (target.isContentEditable || target.matches("input, textarea, select"));

      if (shouldFocusSearch(event, targetIsEditable)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="search-wrap">
      <label className="sr-only" htmlFor="planet-search">
        {t("searchLabel")}
      </label>
      <div className="search-box">
        <Search aria-hidden="true" size={18} strokeWidth={1.8} />
        <input
          aria-keyshortcuts="/"
          autoComplete="off"
          className="search-input"
          id="planet-search"
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder={t("searchPlaceholder")}
          ref={inputRef}
          type="search"
          value={query}
        />
        <kbd aria-hidden="true" className="search-shortcut">
          /
        </kbd>
      </div>
      <p aria-live="polite" className="search-feedback" role="status">
        {hasQuery
          ? results.length > 0
            ? t("searchCount", { count: results.length })
            : t("searchNoResults")
          : t("searchEmpty")}
      </p>
      {hasQuery && results.length > 0 && (
        <ul aria-label={t("searchLabel")} className="search-results">
          {results.map((entry) => {
            const categoryKey = getCategoryKey(entry.category);
            return (
              <li key={`${entry.category}-${entry.id}`}>
                <Link
                  aria-label={t("searchOpenResult", {
                    name: getLocalizedText(entry.name, locale),
                    category: tNavigation(categoryKey),
                  })}
                  className="search-result"
                  href={
                    entry.category === "codes"
                      ? categoryRoutes.codes
                      : `${categoryRoutes[entry.category]}/${entry.slug}`
                  }
                  onClick={() => setQuery("")}
                >
                  <Image
                    alt={getLocalizedText(entry.name, locale)}
                    className="search-result-image"
                    height={40}
                    src={entry.image}
                    width={40}
                  />
                  <span className="search-result-copy">
                    <span className="search-result-name">
                      {getLocalizedText(entry.name, locale)}
                    </span>
                    <span className="search-result-category">
                      {tNavigation(categoryKey)}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="search-result-arrow"
                    size={15}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
