import { describe, expect, it } from "vitest";
import {
  calculateBatchIngredients,
  calculateBatchShortages,
  isBatchRecipeLocked,
  isBatchPortionLimitReached,
  filterBatchRecipes,
  getBatchRecommendations,
  summarizeBatch,
} from "../../src/lib/batch-cooking";
import { migrateRecipeState } from "../../src/store/recipe-store";
import type { Recipe } from "../../src/types/catalog";

const makeRecipe = (overrides: Partial<Recipe> = {}): Recipe => ({
  id: "recipe-1",
  slug: "recipe-1",
  name: { en: "Recipe 1", id: null, ja: null },
  image: "/images/recipes/recipe-1.webp",
  tier: null,
  unlockLevel: null,
  appliance: null,
  quality: null,
  cuisine: null,
  dishType: null,
  strength: null,
  sellPrice: null,
  ingredients: [],
  likedBy: [],
  lovedBy: [],
  verified: false,
  unlockMethod: null,
  notes: null,
  dataSource: null,
  howToMake: { en: [], id: [], ja: [] },
  foodCategory: null,
  effects: null,
  recipeFrom: null,
  detailSource: null,
  ...overrides,
});

describe("batch portion limit", () => {
  it("allows additions below 99 portions and blocks additions at the limit", () => {
    expect(isBatchPortionLimitReached(98)).toBe(false);
    expect(isBatchPortionLimitReached(99)).toBe(true);
  });
});

describe("batch cooking level", () => {
  it("locks only recipes whose known unlock level is above the selected level", () => {
    expect(isBatchRecipeLocked(makeRecipe({ unlockLevel: 6 }), 5)).toBe(true);
    expect(isBatchRecipeLocked(makeRecipe({ unlockLevel: 6 }), 6)).toBe(false);
    expect(isBatchRecipeLocked(makeRecipe({ unlockLevel: null }), 1)).toBe(false);
  });
});

describe("batch ingredient calculations", () => {
  it("returns no ingredients for empty entries, zero portions, or recipes without ingredient data", () => {
    const emptyRecipe = makeRecipe();
    const recipe = makeRecipe({
      ingredients: [{ type: "item", itemId: "apple", qty: 2 }],
    });

    expect(calculateBatchIngredients([], false)).toEqual([]);
    expect(calculateBatchIngredients([{ recipe, portions: 0 }], false)).toEqual([]);
    expect(calculateBatchIngredients([{ recipe: emptyRecipe, portions: 4 }], false)).toEqual([]);
  });

  it("aggregates specific and generic ingredients before applying the reserve", () => {
    const recipe = makeRecipe({
      ingredients: [
        { type: "item", itemId: "apple", qty: 2 },
        { type: "category", category: "fruit", qty: 1 },
      ],
    });

    expect(
      calculateBatchIngredients(
        [
          { recipe, portions: 2 },
          { recipe, portions: 1 },
        ],
        true,
      ),
    ).toEqual([
      { key: "item:apple", type: "item", itemId: "apple", qty: 7 },
      { key: "category:fruit", type: "category", category: "fruit", qty: 4 },
    ]);
  });

  it("combines generic needs across recipes and applies item allocations to the combined total", () => {
    const first = makeRecipe({
      ingredients: [
        { type: "item", itemId: "apple", qty: 1 },
        { type: "category", category: "fruit", qty: 2 },
      ],
    });
    const second = makeRecipe({
      id: "recipe-2",
      slug: "recipe-2",
      ingredients: [{ type: "category", category: "fruit", qty: 3 }],
    });
    const totals = calculateBatchIngredients(
      [
        { recipe: first, portions: 1 },
        { recipe: second, portions: 1 },
      ],
      false,
    );

    expect(totals).toEqual([
      { key: "item:apple", type: "item", itemId: "apple", qty: 1 },
      { key: "category:fruit", type: "category", category: "fruit", qty: 5 },
    ]);
    expect(
      calculateBatchShortages(
        totals,
        { "item:apple": 2, "category:fruit": 1 },
        { "category:fruit": { apple: 2, mango: 1 } },
      ),
    ).toEqual([
      {
        key: "item:apple",
        type: "item",
        itemId: "apple",
        qty: 3,
        stock: 2,
        shortage: 1,
        satisfied: false,
      },
      {
        key: "item:mango",
        type: "item",
        itemId: "mango",
        qty: 1,
        stock: 0,
        shortage: 1,
        satisfied: false,
      },
      {
        key: "category:fruit",
        type: "category",
        category: "fruit",
        qty: 2,
        stock: 1,
        shortage: 1,
        satisfied: false,
      },
    ]);
  });

  it("orders plant, seafood, animal, and other ingredients with shortages first", () => {
    const result = calculateBatchShortages(
      [
        { key: "item:rice", type: "item", itemId: "rice", qty: 2 },
        { key: "item:fish", type: "item", itemId: "fish", qty: 1 },
        { key: "item:meat", type: "item", itemId: "meat", qty: 1 },
        { key: "item:wheat", type: "item", itemId: "wheat", qty: 1 },
        { key: "item:stone", type: "item", itemId: "stone", qty: 1 },
        { key: "item:flower", type: "item", itemId: "flower", qty: 1 },
      ],
      { "item:rice": 2, "item:meat": 1 },
      {},
    );

    expect(result.map(({ key }) => key)).toEqual([
      "item:wheat",
      "item:flower",
      "item:rice",
      "item:fish",
      "item:meat",
      "item:stone",
    ]);
  });

  it("combines allocated generic items with specific demand and counts shared stock once", () => {
    const result = calculateBatchShortages(
      [
        { key: "item:apple", type: "item", itemId: "apple", qty: 5 },
        { key: "category:fruit", type: "category", category: "fruit", qty: 4 },
      ],
      {
        "item:apple": 2,
        "item:mango": 1,
        "category:fruit": 1,
      },
      {
        "category:fruit": {
          apple: 1,
          mango: 2,
        },
      },
    );

    expect(result).toEqual([
      {
        key: "item:apple",
        type: "item",
        itemId: "apple",
        qty: 6,
        stock: 2,
        shortage: 4,
        satisfied: false,
      },
      {
        key: "item:mango",
        type: "item",
        itemId: "mango",
        qty: 2,
        stock: 1,
        shortage: 1,
        satisfied: false,
      },
      {
        key: "category:fruit",
        type: "category",
        category: "fruit",
        qty: 1,
        stock: 1,
        shortage: 0,
        satisfied: true,
      },
    ]);
  });

  it("caps a generic allocation at the category requirement", () => {
    const result = calculateBatchShortages(
      [{ key: "category:fruit", type: "category", category: "fruit", qty: 2 }],
      {},
      { "category:fruit": { apple: 5 } },
    );

    expect(result).toEqual([
      {
        key: "item:apple",
        type: "item",
        itemId: "apple",
        qty: 2,
        stock: 0,
        shortage: 2,
        satisfied: false,
      },
    ]);
  });

  it("summarizes known recipe values and counts missing data", () => {
    const known = makeRecipe({ strength: 10, sellPrice: 20 });
    const unknown = makeRecipe({ id: "unknown", slug: "unknown" });
    const totals = [{ key: "item:apple", type: "item" as const, itemId: "apple", qty: 2 }];
    const shortages = [
      {
        key: "item:apple",
        type: "item" as const,
        itemId: "apple",
        qty: 1,
        stock: 1,
        shortage: 0,
        satisfied: true,
      },
    ];

    expect(
      summarizeBatch(
        [
          { recipe: known, portions: 2 },
          { recipe: unknown, portions: 3 },
        ],
        totals,
        shortages,
      ),
    ).toEqual({
      totalPortions: 5,
      totalStrength: 20,
      missingStrengthRecipes: 1,
      totalSellPrice: 40,
      missingSellPriceRecipes: 1,
      ingredientTypeCount: 1,
      shortageTypeCount: 0,
    });
  });

  it("returns an empty summary when no recipes are planned", () => {
    expect(summarizeBatch([], [], [])).toEqual({
      totalPortions: 0,
      totalStrength: null,
      missingStrengthRecipes: 0,
      totalSellPrice: null,
      missingSellPriceRecipes: 0,
      ingredientTypeCount: 0,
      shortageTypeCount: 0,
    });
  });

  it("filters recipes by all selected fields and ingredient availability", () => {
    const matching = makeRecipe({
      id: "matching",
      slug: "matching",
      tier: "simple",
      appliance: "oven",
      cuisine: "norvan",
      effects: [{ name: "Mighty Strike", level: "I", chance: false }],
      ingredients: [{ type: "item", itemId: "rice", qty: 1 }],
    });
    const incomplete = makeRecipe({
      id: "incomplete",
      slug: "incomplete",
      tier: "simple",
      appliance: "oven",
      cuisine: "norvan",
      effects: [{ name: "Mighty Strike", level: "I", chance: false }],
    });

    expect(
      filterBatchRecipes([matching, incomplete], {
        tiers: ["simple"],
        appliances: ["oven"],
        effects: ["Mighty Strike"],
        cuisines: ["norvan"],
        completeIngredientsOnly: true,
      }),
    ).toEqual([matching]);
  });

  it("recommends the strongest, least ingredient-heavy, and never-cooked recipes", () => {
    const strongest = makeRecipe({
      id: "strongest",
      slug: "strongest",
      strength: 80,
      ingredients: [{ type: "item", itemId: "rice", qty: 3 }],
    });
    const fewest = makeRecipe({
      id: "fewest",
      slug: "fewest",
      strength: 10,
      ingredients: [{ type: "item", itemId: "rice", qty: 1 }],
    });
    const cooked = makeRecipe({
      id: "cooked",
      slug: "cooked",
      strength: 20,
      ingredients: [{ type: "item", itemId: "rice", qty: 2 }],
    });

    expect(getBatchRecommendations([cooked, strongest, fewest], ["cooked"])).toEqual({
      strongest,
      fewestIngredients: fewest,
      neverCooked: strongest,
    });
  });
});

describe("recipe store migration", () => {
  it("preserves v1 recipes, stock, and cooked status while initializing v2 state", () => {
    expect(
      migrateRecipeState({
        cookedRecipeIds: ["baked-rice-pudding"],
        batchItems: [{ recipeId: "baked-rice-pudding", portions: 4 }],
        inventory: { "item:rice": 8 },
      }),
    ).toMatchObject({
      cookedRecipeIds: ["baked-rice-pudding"],
      cookedRecipeCounts: { "baked-rice-pudding": 1 },
      batchItems: [{ recipeId: "baked-rice-pudding", portions: 4 }],
      inventory: { "item:rice": 8 },
      savedPlans: [],
      activePlanId: null,
      genericAllocations: {},
      cookingLevel: 1,
      includeReserve: false,
    });
  });

  it("sanitizes malformed persisted values and caps portion counts", () => {
    expect(
      migrateRecipeState({
        cookedRecipeIds: ["ok", 1],
        batchItems: [
          { recipeId: "too-many", portions: 120 },
          { recipeId: "fraction", portions: 1.5 },
          { recipeId: "", portions: 2 },
        ],
        inventory: { "item:apple": -1, "item:mango": 2.8, invalid: "3" },
      }),
    ).toMatchObject({
      cookedRecipeIds: ["ok"],
      batchItems: [
        { recipeId: "too-many", portions: 99 },
        { recipeId: "fraction", portions: 1 },
      ],
      inventory: { "item:mango": 2 },
    });
  });
});
