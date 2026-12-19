import recipeData from "../../data/recipes.json";
import type { Recipe } from "@/types/catalog";
import { isRecipeComplete } from "./recipe-domain";
import { getRecipeName, getRecipeImagePath } from "./recipe-format";
import { recipesSchema } from "./recipe-schema";

export const recipes: Recipe[] = recipesSchema.parse(recipeData);
export { getRecipeName, getRecipeImagePath, isRecipeComplete };

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.slug === slug);
}
