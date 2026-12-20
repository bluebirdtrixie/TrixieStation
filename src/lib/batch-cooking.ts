import { aggregateBatchIngredients } from "./recipe-domain";
import type {
  AggregatedIngredient,
  RecipeBatchEntry,
} from "./recipe-domain";
import type {
  Recipe,
  RecipeAppliance,
  RecipeCuisine,
  RecipeEffect,
  RecipeTier,
} from "../types/catalog";

export type BatchShortage = AggregatedIngredient & {
  stock: number;
  shortage: number;
  satisfied: boolean;
};

export interface BatchSummary {
  totalPortions: number;
  totalStrength: number | null;
  missingStrengthRecipes: number;
  totalSellPrice: number | null;
  missingSellPriceRecipes: number;
  ingredientTypeCount: number;
  shortageTypeCount: number;
}

export interface BatchRecipeFilters {
  tiers: readonly RecipeTier[];
  appliances: readonly RecipeAppliance[];
  effects: readonly string[];
  cuisines: readonly RecipeCuisine[];
  completeIngredientsOnly: boolean;
}

export type BatchIngredientGroup = "plants" | "seafood" | "animals" | "other";

export function isBatchPortionLimitReached(portions: number): boolean {
  return portions >= 99;
}

export function isBatchRecipeLocked(recipe: Recipe, cookingLevel: number): boolean {
  return recipe.unlockLevel !== null && recipe.unlockLevel > cookingLevel;
}

export function calculateBatchIngredients(
  entries: readonly RecipeBatchEntry[],
  includeReserve: boolean,
): AggregatedIngredient[] {
  const validEntries = entries.flatMap(({ recipe, portions }) => {
    const validPortions = Math.floor(portions);
    return recipe.ingredients.length && Number.isFinite(validPortions) && validPortions > 0
      ? [{ recipe, portions: validPortions }]
      : [];
  });
  const totals = aggregateBatchIngredients(validEntries);

  return includeReserve
    ? totals.map((ingredient) => ({
        ...ingredient,
        qty: Math.ceil(ingredient.qty * 1.1),
      }))
    : totals;
}

function getStock(inventory: Readonly<Record<string, number>>, key: string): number {
  const stock = inventory[key];
  return typeof stock === "number" && Number.isFinite(stock)
    ? Math.max(0, Math.floor(stock))
    : 0;
}

function addQuantity(
  quantities: Map<string, number>,
  itemId: string,
  quantity: number,
): void {
  if (!itemId || !Number.isFinite(quantity) || quantity <= 0) return;
  quantities.set(itemId, (quantities.get(itemId) ?? 0) + Math.floor(quantity));
}

export function getBatchIngredientGroup(
  ingredient: AggregatedIngredient,
): BatchIngredientGroup {
  const value = ingredient.type === "category" ? ingredient.category : ingredient.itemId;
  if (
    /fruit|vegetable|veggie|mushroom|grain|plant|crop|seed|apple|mango|melon|berry|rice|wheat|potato|carrot|corn|tomato|cucumber|cabbage|bamboo|pineapple|plum|avocado|cactus|herb|leaf|flower|pepper/i.test(
      value,
    )
  ) {
    return "plants";
  }
  if (/seafood|fish|clam|oyster|shrimp|crab|lobster|squid|octopus|shellfish|mussel|seaweed/i.test(value)) {
    return "seafood";
  }
  if (/animal|meat|egg|milk|dairy|chicken|beef|pork|mutton|bird|feather/i.test(value)) {
    return "animals";
  }
  return "other";
}

const batchIngredientGroupOrder: Record<BatchIngredientGroup, number> = {
  plants: 0,
  seafood: 1,
  animals: 2,
  other: 3,
};

export function calculateBatchShortages(
  totals: readonly AggregatedIngredient[],
  inventory: Readonly<Record<string, number>>,
  allocations: Readonly<Record<string, Readonly<Record<string, number>>>>,
): BatchShortage[] {
  const itemRequirements = new Map<string, number>();
  const categoryRequirements = new Map<string, number>();

  for (const total of totals) {
    if (total.qty <= 0) continue;
    if (total.type === "item") {
      addQuantity(itemRequirements, total.itemId, total.qty);
      continue;
    }

    const categoryKey = `category:${total.category}`;
    const categoryAllocations = allocations[categoryKey] ?? allocations[total.category] ?? {};
    let remaining = Math.floor(total.qty);
    for (const [itemId, quantity] of Object.entries(categoryAllocations)) {
      const allocated = Math.min(remaining, Math.max(0, Math.floor(quantity)));
      if (allocated <= 0) continue;
      addQuantity(itemRequirements, itemId, allocated);
      remaining -= allocated;
      if (remaining === 0) break;
    }
    if (remaining > 0) {
      categoryRequirements.set(
        total.category,
        (categoryRequirements.get(total.category) ?? 0) + remaining,
      );
    }
  }

  const result: BatchShortage[] = [];
  for (const [itemId, qty] of itemRequirements) {
    const stock = getStock(inventory, `item:${itemId}`);
    const shortage = Math.max(0, qty - stock);
    result.push({
      key: `item:${itemId}`,
      type: "item",
      itemId,
      qty,
      stock,
      shortage,
      satisfied: shortage === 0,
    });
  }
  for (const [category, qty] of categoryRequirements) {
    const stock = getStock(inventory, `category:${category}`);
    const shortage = Math.max(0, qty - stock);
    result.push({
      key: `category:${category}`,
      type: "category",
      category,
      qty,
      stock,
      shortage,
      satisfied: shortage === 0,
    });
  }
  return result.sort(
    (left, right) =>
      batchIngredientGroupOrder[getBatchIngredientGroup(left)] -
        batchIngredientGroupOrder[getBatchIngredientGroup(right)] ||
      Number(left.satisfied) - Number(right.satisfied),
  );
}

export function summarizeBatch(
  entries: readonly RecipeBatchEntry[],
  totals: readonly AggregatedIngredient[],
  shortages: readonly BatchShortage[],
): BatchSummary {
  let totalPortions = 0;
  let totalStrength = 0;
  let totalSellPrice = 0;
  let knownStrengthRecipes = 0;
  let knownSellPriceRecipes = 0;
  let missingStrengthRecipes = 0;
  let missingSellPriceRecipes = 0;

  for (const { recipe, portions } of entries) {
    const count = Number.isFinite(portions) ? Math.max(0, Math.floor(portions)) : 0;
    totalPortions += count;
    if (recipe.strength === null) {
      missingStrengthRecipes += 1;
    } else {
      totalStrength += recipe.strength * count;
      knownStrengthRecipes += 1;
    }
    if (recipe.sellPrice === null) {
      missingSellPriceRecipes += 1;
    } else {
      totalSellPrice += recipe.sellPrice * count;
      knownSellPriceRecipes += 1;
    }
  }

  return {
    totalPortions,
    totalStrength: knownStrengthRecipes ? totalStrength : null,
    missingStrengthRecipes,
    totalSellPrice: knownSellPriceRecipes ? totalSellPrice : null,
    missingSellPriceRecipes,
    ingredientTypeCount: totals.length,
    shortageTypeCount: shortages.filter(({ shortage }) => shortage > 0).length,
  };
}

export function filterBatchRecipes(
  recipes: readonly Recipe[],
  filters: BatchRecipeFilters,
): Recipe[] {
  return recipes.filter((recipe) => {
    if (filters.tiers.length && (!recipe.tier || !filters.tiers.includes(recipe.tier))) {
      return false;
    }
    if (
      filters.appliances.length &&
      (!recipe.appliance || !filters.appliances.includes(recipe.appliance))
    ) {
      return false;
    }
    if (
      filters.cuisines.length &&
      (!recipe.cuisine || !filters.cuisines.includes(recipe.cuisine))
    ) {
      return false;
    }
    if (
      filters.effects.length &&
      !recipe.effects?.some((effect: RecipeEffect) => filters.effects.includes(effect.name))
    ) {
      return false;
    }
    return !filters.completeIngredientsOnly || recipe.ingredients.length > 0;
  });
}

export interface BatchRecommendations {
  strongest: Recipe | null;
  fewestIngredients: Recipe | null;
  neverCooked: Recipe | null;
}

export function getBatchRecommendations(
  recipes: readonly Recipe[],
  cookedRecipeIds: readonly string[],
): BatchRecommendations {
  const withIngredients = recipes.filter(({ ingredients }) => ingredients.length > 0);
  const strongest = recipes
    .filter(({ strength }) => strength !== null)
    .reduce<Recipe | null>(
      (best, recipe) =>
        !best || (recipe.strength ?? 0) > (best.strength ?? 0) ? recipe : best,
      null,
    );
  const fewestIngredients = withIngredients.reduce<Recipe | null>(
    (best, recipe) => {
      const quantity = recipe.ingredients.reduce((sum, ingredient) => sum + ingredient.qty, 0);
      const bestQuantity = best?.ingredients.reduce(
        (sum, ingredient) => sum + ingredient.qty,
        0,
      );
      return !best || (bestQuantity !== undefined && quantity < bestQuantity)
        ? recipe
        : best;
    },
    null,
  );
  const cooked = new Set(cookedRecipeIds);

  return {
    strongest,
    fewestIngredients,
    neverCooked: recipes.find(({ id }) => !cooked.has(id)) ?? null,
  };
}
