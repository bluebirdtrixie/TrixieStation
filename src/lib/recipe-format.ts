import type { Locale, Recipe } from "@/types/catalog";

export function getRecipeName(recipe: Recipe, locale: Locale): string {
  return recipe.name[locale] || recipe.name.en;
}

export function getRecipeImagePath(recipe: Recipe): string {
  return recipe.image || `/images/recipes/${recipe.id}.webp`;
}
