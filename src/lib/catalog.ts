import Fuse from "fuse.js";
import type { Locale, LocalizedText, SearchableCatalogEntry } from "@/types/catalog";

export function getLocalizedText(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en;
}

export function searchCatalog<T extends SearchableCatalogEntry>(
  entries: readonly T[],
  query: string,
  limit = 8,
): T[] {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) return [];

  const exactMatches = entries.filter((entry) => {
    const searchableText = [
      ...Object.values(entry.name),
      ...(entry.keywords ?? []).flatMap((keywords) => Object.values(keywords)),
    ];
    return searchableText.some(
      (value) =>
        typeof value === "string" &&
        value.toLocaleLowerCase().includes(normalizedQuery.toLocaleLowerCase()),
    );
  });

  if (exactMatches.length > 0) {
    return exactMatches.slice(0, limit);
  }

  const fuse = new Fuse(entries, {
    includeScore: true,
    threshold: 0.38,
    ignoreLocation: true,
    keys: [
      { name: "name.en", weight: 1 },
      { name: "name.id", weight: 1 },
      { name: "name.ja", weight: 1 },
      { name: "description.en", weight: 0.4 },
      { name: "description.id", weight: 0.4 },
      { name: "description.ja", weight: 0.4 },
      { name: "keywords.en", weight: 0.8 },
      { name: "keywords.id", weight: 0.8 },
      { name: "keywords.ja", weight: 0.8 },
    ],
  });

  return fuse.search(normalizedQuery, { limit }).map(({ item }) => item);
}
