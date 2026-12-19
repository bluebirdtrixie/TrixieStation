import bugs from "../../data/bugs.json";
import codes from "../../data/codes.json";
import fish from "../../data/fish.json";
import furniture from "../../data/furniture.json";
import items from "../../data/items.json";
import neighbors from "../../data/neighbors.json";
import shoreDwellers from "../../data/shore-dwellers.json";
import type { LocalizedText, SearchableCatalogEntry } from "@/types/catalog";
import { recipes } from "@/lib/recipes";

const image = "/images/placeholder.svg";
const itemNames = new Map(items.map((entry) => [entry.id, entry.name]));

export const searchEntries: SearchableCatalogEntry[] = [
  ...recipes.map((entry) => ({
    ...entry,
    category: "recipes" as const,
    name: {
      en: entry.name.en,
      id: entry.name.id ?? undefined,
      ja: entry.name.ja ?? undefined,
    },
    keywords: entry.ingredients.flatMap((ingredient) => {
      if (ingredient.type !== "item") return [];
      const itemName = itemNames.get(ingredient.itemId);
      return itemName ? [itemName] : [];
    }),
  })),
  ...fish.map((entry) => ({ ...entry, category: "fish" as const })),
  ...bugs.map((entry) => ({ ...entry, category: "bugs" as const })),
  ...shoreDwellers.map((entry) => ({ ...entry, category: "shore-dwellers" as const })),
  ...items.map((entry) => ({ ...entry, category: "items" as const })),
  ...furniture.map((entry) => ({ ...entry, category: "furniture" as const })),
  ...neighbors.map((entry) => ({
    ...entry,
    category: "neighbors" as const,
    description: entry.role,
    keywords: entry.alias ? [{ en: entry.alias }] : [],
  })),
  ...codes.map((entry) => ({
    ...entry,
    category: "codes" as const,
    image,
    keywords: [{ en: entry.code, id: entry.code, ja: entry.code } satisfies LocalizedText],
  })),
];
