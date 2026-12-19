import type {
  Recipe,
  RecipeAppliance,
  RecipeCuisine,
  RecipeDishType,
  RecipeIngredient,
  RecipeItem,
  RecipeQuality,
  RecipeTier,
} from "@/types/catalog";
import Fuse from "fuse.js";

export interface RecipeBatchEntry {
  recipe: Recipe;
  portions: number;
}

export type AggregatedIngredient =
  | {
      key: string;
      type: "item";
      itemId: string;
      qty: number;
    }
  | {
      key: string;
      type: "category";
      category: string;
      qty: number;
    };

export interface RecipeFilterOptions {
  tier: RecipeTier[];
  appliance: RecipeAppliance[];
  quality: RecipeQuality[];
  cuisine: RecipeCuisine[];
  dishType: RecipeDishType[];
  effects: string[];
  ingredients: string[];
}

export const recipeApplianceOptions: readonly RecipeAppliance[] = [
  "cooking-pot",
  "blender",
  "oven",
];

export function getRecipeApplianceFilters(
  params: Pick<URLSearchParams, "getAll">,
): RecipeAppliance[] {
  const selected = new Set(params.getAll("appliance"));
  return recipeApplianceOptions.filter((appliance) => selected.has(appliance));
}

export function setRecipeApplianceFilters(
  params: URLSearchParams,
  appliances: readonly RecipeAppliance[],
): void {
  const selected = new Set(appliances);
  params.delete("appliance");
  recipeApplianceOptions.forEach((appliance) => {
    if (selected.has(appliance)) params.append("appliance", appliance);
  });
  params.delete("page");
}

export type RecipeMultiFilterKey = "cuisine" | "dishType" | "effect";

export function getRecipeMultiFilters(
  params: Pick<URLSearchParams, "getAll">,
  key: RecipeMultiFilterKey,
  options: readonly string[],
): string[] {
  const selected = new Set(params.getAll(key));
  return options.filter((option) => selected.has(option));
}

export function setRecipeMultiFilters(
  params: URLSearchParams,
  key: RecipeMultiFilterKey,
  values: readonly string[],
  options: readonly string[],
): void {
  const selected = new Set(values);
  params.delete(key);
  options.forEach((option) => {
    if (selected.has(option)) params.append(key, option);
  });
  params.delete("page");
}

export function isRecipeComplete(recipe: Recipe): boolean {
  return Boolean(
    recipe.verified &&
      recipe.tier &&
      recipe.unlockLevel !== null &&
      recipe.appliance &&
      recipe.quality &&
      recipe.cuisine &&
      recipe.dishType &&
      recipe.strength !== null &&
      recipe.sellPrice !== null &&
      recipe.ingredients.length,
  );
}

export function getRecipesLovedByNeighbor(
  recipes: readonly Recipe[],
  neighborId: string,
): Recipe[] {
  return recipes.filter(({ lovedBy }) => lovedBy.includes(neighborId));
}

export function getRecipeFilterOptions(recipes: readonly Recipe[]): RecipeFilterOptions {
  const unique = <T extends string>(values: (T | null)[]) =>
    [...new Set(values.filter((value): value is T => Boolean(value)))].sort((a, b) =>
      a.localeCompare(b),
    );

  return {
    tier: unique(recipes.map(({ tier }) => tier)),
    appliance: unique(recipes.map(({ appliance }) => appliance)),
    quality: unique(recipes.map(({ quality }) => quality)),
    cuisine: unique(recipes.map(({ cuisine }) => cuisine)),
    dishType: unique(recipes.map(({ dishType }) => dishType)),
    effects: [
      ...new Set(
        recipes.flatMap(({ effects }) => effects?.map(({ name }) => name) ?? []),
      ),
    ].sort((a, b) => a.localeCompare(b)),
    ingredients: [
      ...new Set(
        recipes.flatMap(({ ingredients }) =>
          ingredients.map((ingredient) =>
            ingredient.type === "item"
              ? `item:${ingredient.itemId}`
              : `category:${ingredient.category}`,
          ),
        ),
      ),
    ].sort((a, b) => a.localeCompare(b)),
  };
}

export type RecipeSortKey =
  | "name"
  | "quality"
  | "strength"
  | "sellPrice"
  | "unlockLevel";

const qualityRank: Record<string, number> = {
  common: 1,
  rare: 2,
  stellar: 3,
};

export function sortRecipes(
  recipes: readonly Recipe[],
  sortBy: RecipeSortKey,
  locale = "en",
): Recipe[] {
  return [...recipes].sort((left, right) => {
    const leftValue = left[sortBy];
    const rightValue = right[sortBy];
    if (leftValue === null) return rightValue === null ? 0 : 1;
    if (rightValue === null) return -1;
    if (sortBy === "name") {
      return left.name.en.localeCompare(right.name.en, locale, { sensitivity: "base" });
    }
    if (sortBy === "quality") {
      return (qualityRank[String(leftValue)] ?? 100) - (qualityRank[String(rightValue)] ?? 100);
    }
    return Number(leftValue) - Number(rightValue);
  });
}

export function getRecipeCurrentPage(
  pageParam: string | null,
  totalPages: number,
  hasPendingQuery: boolean,
): number {
  if (hasPendingQuery) return 1;
  const page = Number(pageParam);
  const requestedPage = Number.isInteger(page) && page > 0 ? page : 1;
  return Math.min(requestedPage, Math.max(1, totalPages));
}

export function setRecipePageParams(
  params: URLSearchParams,
  page: number,
  query: string,
): void {
  const search = query.trim();
  if (search) params.set("q", search);
  else params.delete("q");

  if (page === 1) params.delete("page");
  else params.set("page", String(page));
}

export function aggregateBatchIngredients(entries: readonly RecipeBatchEntry[]): AggregatedIngredient[] {
  const totals = new Map<string, AggregatedIngredient>();
  for (const { recipe, portions } of entries) {
    for (const ingredient of recipe.ingredients) {
      const key =
        ingredient.type === "item"
          ? `item:${ingredient.itemId}`
          : `category:${ingredient.category}`;
      const current = totals.get(key);
      if (current) {
        current.qty += ingredient.qty * portions;
      } else {
        totals.set(
          key,
          ingredient.type === "item"
            ? {
                key,
                type: "item",
                itemId: ingredient.itemId,
                qty: ingredient.qty * portions,
              }
            : {
                key,
                type: "category",
                category: ingredient.category,
                qty: ingredient.qty * portions,
              },
        );
      }
    }
  }
  return [...totals.values()];
}

function isIngredientAvailable(
  ingredient: RecipeIngredient,
  selectedItems: ReadonlySet<string>,
  itemCategories: ReadonlyMap<string, readonly string[]>,
): boolean {
  if (ingredient.type === "item") {
    return selectedItems.has(ingredient.itemId);
  }
  return [...selectedItems].some((itemId) =>
    itemCategories.get(itemId)?.includes(ingredient.category),
  );
}

export interface RecipeFinderResults {
  ready: Recipe[];
  missingOne: Recipe[];
  tierUnlocks: Recipe[];
  skippedIncomplete: number;
}

export interface RecipeSearchEntry {
  recipe: Recipe;
  names: string[];
  ingredients: string[];
}

export function createRecipeSearchIndex(
  recipes: Recipe[],
  items: RecipeItem[],
): RecipeSearchEntry[] {
  return recipes.map((recipe) => {
    const names = [recipe.name.en, recipe.name.id, recipe.name.ja].filter(
      (name): name is string => Boolean(name),
    );
    const ingredients = recipe.ingredients.flatMap((ingredient) => {
      if (ingredient.type === "category") return [ingredient.category];
      const item = items.find(({ id }) => id === ingredient.itemId);
      return item
        ? Object.values(item.name).filter((name): name is string => Boolean(name))
        : [ingredient.itemId];
    });
    return { recipe, names, ingredients };
  });
}

export function searchRecipes(
  entries: readonly RecipeSearchEntry[],
  query: string,
): Recipe[] {
  const search = query.trim();
  if (!search) return entries.map(({ recipe }) => recipe);
  return new Fuse(entries, {
    threshold: 0.38,
    ignoreLocation: true,
    keys: ["names", "ingredients"],
  })
    .search(search)
    .map(({ item }) => item.recipe);
}

export interface RecipeListFilters {
  tier: readonly string[];
  appliance: readonly string[];
  quality: readonly string[];
  cuisine: readonly string[];
  dishType: readonly string[];
  effects: readonly string[];
  ingredients: readonly string[];
  status: "all" | "cooked" | "uncooked";
  completeness: "all" | "verified" | "needs-verification";
  cookedIds: readonly string[];
}

export function filterRecipeList(
  recipes: readonly Recipe[],
  filters: RecipeListFilters,
): Recipe[] {
  const cooked = new Set(filters.cookedIds);
  const selectedFields = [
    ["tier", filters.tier],
    ["appliance", filters.appliance],
    ["quality", filters.quality],
    ["cuisine", filters.cuisine],
    ["dishType", filters.dishType],
  ] as const;

  return recipes.filter((recipe) => {
    if (
      selectedFields.some(([field, selected]) => {
        const value = recipe[field];
        return selected.length > 0 && (value === null || !selected.includes(value));
      })
    ) {
      return false;
    }

    if (
      filters.effects.length &&
      !recipe.effects?.some(({ name }) => filters.effects.includes(name))
    ) {
      return false;
    }

    if (filters.ingredients.length) {
      const recipeIngredients = recipe.ingredients.map((ingredient) =>
        ingredient.type === "item"
          ? `item:${ingredient.itemId}`
          : `category:${ingredient.category}`,
      );
      if (!filters.ingredients.some((ingredient) => recipeIngredients.includes(ingredient))) {
        return false;
      }
    }

    const isCooked = cooked.has(recipe.id);
    if (filters.status === "cooked" && !isCooked) return false;
    if (filters.status === "uncooked" && isCooked) return false;
    if (filters.completeness === "verified" && !recipe.verified) return false;
    if (filters.completeness === "needs-verification" && recipe.verified) return false;
    return true;
  });
}

export function findRecipes(
  recipes: readonly Recipe[],
  selectedItemIds: readonly string[],
  itemCategories: ReadonlyMap<string, readonly string[]>,
  selectedAppliances: readonly string[],
  cookingLevel = 1,
): RecipeFinderResults {
  const selectedItems = new Set(selectedItemIds);
  const ready: Recipe[] = [];
  const missingOne: Recipe[] = [];
  const candidates: Recipe[] = [];
  let skippedIncomplete = 0;

  for (const recipe of recipes) {
    if (!recipe.ingredients.length) {
      skippedIncomplete += 1;
      continue;
    }
    if (
      selectedAppliances.length &&
      (!recipe.appliance || !selectedAppliances.includes(recipe.appliance))
    ) {
      continue;
    }

    candidates.push(recipe);
    const missing = recipe.ingredients.filter(
      (ingredient) => !isIngredientAvailable(ingredient, selectedItems, itemCategories),
    );
    if (missing.length === 0) ready.push(recipe);
    else if (missing.length === 1) missingOne.push(recipe);
  }

  const unlockedTiers = new Set(
    recipes
      .filter(
        ({ tier, unlockLevel }) =>
          tier && unlockLevel !== null && unlockLevel <= cookingLevel,
      )
      .map(({ tier }) => tier),
  );
  const tierUnlocks = candidates.filter(
    ({ tier, unlockLevel }) =>
      tier !== null &&
      unlockLevel !== null &&
      unlockLevel > cookingLevel &&
      !unlockedTiers.has(tier),
  );

  return { ready, missingOne, tierUnlocks, skippedIncomplete };
}
