import type { Locale, Recipe } from "@/types/catalog";

export function getRecipeName(recipe: Recipe, locale: Locale): string {
  return recipe.name[locale] || recipe.name.en;
}

export function getRecipeInstructions(recipe: Recipe, locale: Locale): string[] {
  return recipe.howToMake[locale].length
    ? recipe.howToMake[locale]
    : recipe.howToMake.en;
}

export function getRecipeImagePath(recipe: Recipe): string {
  return recipe.image || `/images/recipes/${recipe.id}.webp`;
}
