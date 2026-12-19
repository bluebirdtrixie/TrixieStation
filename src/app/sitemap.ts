import type { MetadataRoute } from "next";
import bugs from "../../data/bugs.json";
import fish from "../../data/fish.json";
import furniture from "../../data/furniture.json";
import items from "../../data/items.json";
import neighbors from "../../data/neighbors.json";
import shoreDwellers from "../../data/shore-dwellers.json";
import { routing } from "@/i18n/routing";
import { recipes } from "@/lib/recipes";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://petit-planet-atlas.example";
const localizedSections = [
  "",
  "recipes",
  "animals",
  "items",
  "materials",
  "furniture",
  "neighbors",
  "market",
  "tools",
  "tools/batch-cooking",
  "tools/recipe-finder",
  "codes",
  "my-planet",
];
const detailPaths = [
  ...recipes.map((entry) => `recipes/${entry.slug}`),
  ...[...fish, ...bugs, ...shoreDwellers].map((entry) => `animals/${entry.slug}`),
  ...items.map((entry) => `items/${entry.slug}`),
  ...furniture.map((entry) => `furniture/${entry.slug}`),
  ...neighbors.map((entry) => `neighbors/${entry.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...localizedSections, ...detailPaths].flatMap((path) =>
    routing.locales.map((locale) => {
      const localizedPath = `/${locale}${path ? `/${path}` : ""}`;
      return {
        url: new URL(localizedPath, siteUrl).toString(),
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((alternateLocale) => [
              alternateLocale,
              new URL(
                `/${alternateLocale}${path ? `/${path}` : ""}`,
                siteUrl,
              ).toString(),
            ]),
          ),
        },
      };
    }),
  );
}
