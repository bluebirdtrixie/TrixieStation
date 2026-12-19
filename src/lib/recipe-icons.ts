import type { RecipeIconMap, RecipeIngredient } from "@/types/catalog";

export function getRecipeIngredientIconPath(
  iconMap: RecipeIconMap,
  ingredient: RecipeIngredient,
): string | undefined {
  if (ingredient.type === "category") {
    return iconMap.categories[ingredient.category] ?? iconMap.items[ingredient.category];
  }

  return iconMap.items[ingredient.itemId];
}
