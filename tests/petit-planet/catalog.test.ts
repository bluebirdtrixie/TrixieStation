import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

const catalogUrl = new URL("../../src/lib/catalog.ts", import.meta.url);
const catalog = existsSync(catalogUrl) ? await import(catalogUrl.href) : {};
const localize = catalog.getLocalizedText;
const searchCatalog = catalog.searchCatalog as
  | (<T>(entries: readonly T[], query: string, limit?: number) => T[])
  | undefined;

const entries = [
  {
    id: "recipe-01",
    slug: "cloudlet-cookies",
    category: "recipes",
    name: { en: "Cloudlet Cookies", id: "Kue Awan", ja: "クラウドクッキー" },
    description: { en: "A soft cookie", id: "Kue lembut", ja: "やわらかいクッキー" },
    image: "/images/placeholder.svg",
    keywords: [{ en: "Cloud Flour", id: "Tepung Awan", ja: "くものこな" }],
  },
  {
    id: "animal-01",
    slug: "moonfish",
    category: "animals",
    name: { en: "Moonfish", id: "Ikan Bulan", ja: "月魚" },
    description: { en: "A fish", id: "Seekor ikan", ja: "魚" },
    image: "/images/placeholder.svg",
  },
];

test("localized text falls back to English when the locale is missing", () => {
  assert.equal(localize?.({ en: "Moon", id: "Bulan" }, "ja"), "Moon");
});

test("global search finds entries by English or Japanese name across categories", () => {
  assert.deepEqual(searchCatalog?.(entries, "cookies").map((entry) => entry.id), ["recipe-01"]);
  assert.deepEqual(searchCatalog?.(entries, "月魚").map((entry) => entry.id), ["animal-01"]);
});

test("global search returns no results for whitespace", () => {
  assert.deepEqual(searchCatalog?.(entries, "   "), []);
});

test("global search ignores unavailable localized names and keywords", () => {
  const partiallyLocalizedEntry = {
    ...entries[0],
    name: { en: "Cloudlet Cookies", id: undefined, ja: undefined },
    keywords: [{ en: "Cloud Flour", id: undefined, ja: undefined }],
  };

  assert.deepEqual(
    searchCatalog?.([partiallyLocalizedEntry], "cookies").map((entry) => entry.id),
    ["recipe-01"],
  );
  assert.deepEqual(
    searchCatalog?.([partiallyLocalizedEntry], "cloud flour").map((entry) => entry.id),
    ["recipe-01"],
  );
});

test("global search matches localized recipe ingredient names", () => {
  assert.deepEqual(searchCatalog?.(entries, "くものこな").map((entry) => entry.id), ["recipe-01"]);
});

test("global search favors an exact localized name over a near name", () => {
  const entriesWithNearMatch = [
    entries[0],
    {
      ...entries[0],
      id: "item-cloudberry",
      slug: "cloudberry",
      name: { en: "Cloudberry", id: "Buah Awan", ja: "クラウドベリー" },
    },
  ];

  assert.deepEqual(
    searchCatalog?.(entriesWithNearMatch, "クラウドクッキー").map((entry) => entry.id),
    ["recipe-01"],
  );
});
