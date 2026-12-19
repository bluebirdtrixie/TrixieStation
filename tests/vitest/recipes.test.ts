import { describe, expect, it } from "vitest";
import { recipesSchema, recipeSchema } from "../../src/lib/recipe-schema";
import { getRecipeInstructions } from "../../src/lib/recipe-format";
import { getRecipeName, recipes } from "../../src/lib/recipes";
import {
  aggregateBatchIngredients,
  findRecipes,
  filterRecipeList,
  getRecipeApplianceFilters,
  getRecipeCurrentPage,
  getRecipeFilterOptions,
  getRecipesLovedByNeighbor,
  getRecipeMultiFilters,
  searchRecipes,
  setRecipeApplianceFilters,
  setRecipeMultiFilters,
  setRecipePageParams,
  sortRecipes,
} from "../../src/lib/recipe-domain";
import {
  importRecipeCsv,
  parseCsv,
  parseRecipeEffects,
  parseRecipeIngredients,
} from "../../scripts/csv-to-json";
import type { Recipe } from "../../src/types/catalog";

const makeRecipe = (overrides: Partial<Recipe> = {}): Recipe => ({
  id: "recipe-1",
  slug: "first-recipe",
  name: { en: "First Recipe", id: null, ja: null },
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

describe("recipe data validation", () => {
  it("loads all supplied recipes and falls back to English for empty translations", () => {
    const first = recipes[0];
    expect(recipes).toHaveLength(112);
    expect(first.name.id).toBeNull();
    expect(getRecipeName(first, "ja")).toBe(first.name.en);
    expect(first.effects).toBeNull();
    expect(first.recipeFrom).toBeNull();
    expect(
      recipes.find(({ id }) => id === "BambooAppleSlushie")?.unlockMethod,
    ).toEqual({ en: "Neighbor: Yunguo" });
  });

  it("rejects duplicated ids and slugs with actionable errors", () => {
    const first = {
      id: "same-id",
      slug: "same-slug",
      name: { en: "First", id: null, ja: null },
      image: "/images/recipes/first.webp",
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
    };

    expect(() => recipesSchema.parse([first, { ...first, id: "same-id", slug: "other" }]))
      .toThrow("Duplicate recipe id: same-id");
    expect(() => recipesSchema.parse([first, { ...first, id: "other", slug: "same-slug" }]))
      .toThrow("Duplicate recipe slug: same-slug");
    expect(recipeSchema.parse(first).name.id).toBeNull();
    expect(
      recipeSchema.parse({
        ...first,
        ingredients: [{ type: "category", category: "fruit", qty: 2 }],
      }).ingredients,
    ).toEqual([{ type: "category", category: "fruit", qty: 2 }]);
    expect(() =>
      recipeSchema.parse({
        ...first,
        ingredients: [{ type: "item", itemId: "wheat", qty: 0 }],
      }),
    ).toThrow();
  });
});

describe("recipe instructions", () => {
  it("uses localized instructions and falls back to English when a translation is empty", () => {
    const recipe = makeRecipe({
      howToMake: {
        en: ["Add rice and milk."],
        id: ["Masukkan nasi dan susu."],
        ja: [],
      },
    });

    expect(getRecipeInstructions(recipe, "id")).toEqual(["Masukkan nasi dan susu."]);
    expect(getRecipeInstructions(recipe, "ja")).toEqual(["Add rice and milk."]);
  });
});

describe("recipe domain", () => {
  it("uses the first page while the typed query has not reached the URL yet", () => {
    expect(getRecipeCurrentPage("3", 5, true)).toBe(1);
    expect(getRecipeCurrentPage("3", 5, false)).toBe(3);
  });

  it("applies a pending search query and page change together", () => {
    const params = new URLSearchParams("view=grid&page=3");

    setRecipePageParams(params, 2, "new search");

    expect(params.get("q")).toBe("new search");
    expect(params.get("page")).toBe("2");
    expect(params.get("view")).toBe("grid");
  });

  it("reads only valid unique appliance filters from the URL", () => {
    const params = new URLSearchParams(
      "appliance=oven&appliance=OVEN&appliance=blender&appliance=oven",
    );

    expect(getRecipeApplianceFilters(params)).toEqual(["blender", "oven"]);
  });

  it("updates appliance filters without clearing other URL settings", () => {
    const params = new URLSearchParams("q=soup&view=table&sort=quality&page=3");

    setRecipeApplianceFilters(params, ["cooking-pot", "oven"]);

    expect(params.getAll("appliance")).toEqual(["cooking-pot", "oven"]);
    expect(params.get("page")).toBeNull();
    expect(params.get("q")).toBe("soup");
    expect(params.get("view")).toBe("table");
    expect(params.get("sort")).toBe("quality");
  });

  it("omits filters that have no populated values", () => {
    expect(getRecipeFilterOptions([makeRecipe()])).toEqual({
      tier: [],
      appliance: [],
      quality: [],
      cuisine: [],
      dishType: [],
      effects: [],
      ingredients: [],
    });
  });

  it("derives effect filter options only from populated recipe effects", () => {
    const options = getRecipeFilterOptions([
      makeRecipe({
        effects: [
          { name: "Power Spread", level: "I", chance: true },
          { name: "Mighty Strike", level: "II", chance: false },
        ],
      }),
      makeRecipe({ id: "empty", slug: "empty", effects: null }),
    ]);

    expect(options.effects).toEqual(["Mighty Strike", "Power Spread"]);
  });

  it("reads and writes only available unique value filters in canonical order", () => {
    const options = ["hexian", "norvan", "taffean"];
    const params = new URLSearchParams("cuisine=taffean&cuisine=unknown&cuisine=hexian");

    expect(getRecipeMultiFilters(params, "cuisine", options)).toEqual(["hexian", "taffean"]);
    setRecipeMultiFilters(params, "cuisine", ["taffean", "hexian", "hexian"], options);

    expect(params.getAll("cuisine")).toEqual(["hexian", "taffean"]);
  });

  it("filters recipes by any selected cooking effect name", () => {
    const hasEffect = makeRecipe({
      id: "effect",
      slug: "effect",
      effects: [{ name: "Power Spread", level: "I", chance: true }],
    });
    const noEffect = makeRecipe({ id: "none", slug: "none", effects: null });

    expect(
      filterRecipeList([hasEffect, noEffect], {
        tier: [],
        appliance: [],
        quality: [],
        cuisine: [],
        dishType: [],
        effects: ["Power Spread"],
        ingredients: [],
        status: "all",
        completeness: "all",
        cookedIds: [],
      }).map(({ id }) => id),
    ).toEqual(["effect"]);
  });

  it("finds recipes loved by the requested neighbor ID", () => {
    const result = getRecipesLovedByNeighbor(
      [
        makeRecipe({ id: "loved", lovedBy: ["neighbor-1"] }),
        makeRecipe({ id: "liked", lovedBy: ["neighbor-2"] }),
        makeRecipe({ id: "unlisted", lovedBy: [] }),
      ],
      "neighbor-1",
    );

    expect(result.map(({ id }) => id)).toEqual(["loved"]);
  });

  it("sorts empty numeric values after populated values", () => {
    const recipes = [
      makeRecipe({ id: "empty", slug: "empty", sellPrice: null }),
      makeRecipe({ id: "priced", slug: "priced", sellPrice: 40 }),
    ];

    expect(sortRecipes(recipes, "sellPrice").map(({ id }) => id)).toEqual([
      "priced",
      "empty",
    ]);
  });

  it("sorts lowercase quality values by rarity rank", () => {
    const recipes = [
      makeRecipe({ id: "stellar", slug: "stellar", quality: "stellar" }),
      makeRecipe({ id: "common", slug: "common", quality: "common" }),
      makeRecipe({ id: "rare", slug: "rare", quality: "rare" }),
    ];

    expect(sortRecipes(recipes, "quality").map(({ id }) => id)).toEqual([
      "common",
      "rare",
      "stellar",
    ]);
  });

  it("searches localized names and ingredient labels fuzzily", () => {
    const recipe = makeRecipe({
      name: { en: "Golden Fish Soup", id: null, ja: "黄金の魚スープ" },
    });

    expect(
      searchRecipes(
        [{ recipe, names: ["Golden Fish Soup", "黄金の魚スープ"], ingredients: ["Bamboo"] }],
        "bambo",
      ),
    ).toEqual([recipe]);
    expect(
      searchRecipes(
        [{ recipe, names: ["Golden Fish Soup", "黄金の魚スープ"], ingredients: [] }],
        "黄金の魚",
      ),
    ).toEqual([recipe]);
  });

  it("combines multi-select filters with cooked and verification status", () => {
    const verified = makeRecipe({
      id: "verified",
      tier: "simple",
      verified: true,
    });
    const unverified = makeRecipe({
      id: "unverified",
      tier: "signature",
      verified: false,
    });

    expect(
      filterRecipeList([verified, unverified], {
        tier: ["simple"],
        appliance: [],
        quality: [],
        cuisine: [],
        dishType: [],
        effects: [],
        ingredients: [],
        status: "cooked",
        completeness: "verified",
        cookedIds: ["verified"],
      }).map(({ id }) => id),
    ).toEqual(["verified"]);
  });

  it("multiplies item and generic ingredient quantities by portions", () => {
    const recipe = makeRecipe({
      ingredients: [
        { type: "item", itemId: "wheat", qty: 1 },
        { type: "category", category: "fruit", qty: 2 },
      ],
    });

    expect(aggregateBatchIngredients([{ recipe, portions: 3 }])).toEqual([
      { key: "item:wheat", type: "item", itemId: "wheat", qty: 3 },
      { key: "category:fruit", type: "category", category: "fruit", qty: 6 },
    ]);
  });

  it("matches generic ingredients and reports incomplete recipes skipped", () => {
    const result = findRecipes(
      [
        makeRecipe({
          id: "fruit-recipe",
          ingredients: [{ type: "category", category: "fruit", qty: 1 }],
        }),
        makeRecipe({
          id: "incomplete",
          ingredients: [],
        }),
      ],
      ["apple"],
      new Map([["apple", ["fruit"]]]),
      [],
    );

    expect(result.ready.map(({ id }) => id)).toEqual(["fruit-recipe"]);
    expect(result.skippedIncomplete).toBe(1);
  });
});

describe("recipe CSV import", () => {
  it("parses effect levels and optional chance markers", () => {
    expect(
      parseRecipeEffects("Power Spread I (chance)|Mighty Strike III", 2),
    ).toEqual([
      { name: "Power Spread", level: "I", chance: true },
      { name: "Mighty Strike", level: "III", chance: false },
    ]);
  });

  it("imports nullable food metadata, effects, and loved-by IDs", () => {
    const result = importRecipeCsv(
      [
        "id,food_category,strength,sell_price,effect,loved_by,cuisine,dish_type",
        "r1,mixed,42,18,Power Spread I (chance)|Mighty Strike II,neighbor-1|neighbor-2,hexian,stir-fry",
      ].join("\n"),
      [makeRecipe({ id: "r1" })],
    );

    expect(result.recipes[0]).toMatchObject({
      foodCategory: "mixed",
      strength: 42,
      sellPrice: 18,
      effects: [
        { name: "Power Spread", level: "I", chance: true },
        { name: "Mighty Strike", level: "II", chance: false },
      ],
      lovedBy: ["neighbor-1", "neighbor-2"],
      cuisine: "hexian",
      dishType: "stir-fry",
    });
  });

  it("reports invalid effect syntax and new enum values with CSV row numbers", () => {
    for (const [header, value, message] of [
      ["effect", "Power Spread IV", "invalid effect"],
      ["food_category", "seafood", "invalid food_category"],
      ["cuisine", "unknown", "invalid cuisine"],
      ["dish_type", "snack", "invalid dish_type"],
    ]) {
      expect(() =>
        importRecipeCsv(
          `id,${header}\nr1,${value}`,
          [makeRecipe({ id: "r1" })],
        ),
      ).toThrow(`Row 2: ${message}`);
    }
  });

  it("leaves existing metadata unchanged when the corresponding CSV cells are blank", () => {
    const original = makeRecipe({
      id: "r1",
      strength: 55,
      foodCategory: "veggie",
      effects: [{ name: "Quick Tilling", level: "II", chance: true }],
      lovedBy: ["neighbor-1"],
    });
    const result = importRecipeCsv(
      "id,food_category,strength,effect,loved_by\nr1,,,,",
      [original],
    );

    expect(result.recipes[0]).toMatchObject({
      strength: 55,
      foodCategory: "veggie",
      effects: [{ name: "Quick Tilling", level: "II", chance: true }],
      lovedBy: ["neighbor-1"],
    });
  });

  it("parses quoted comma-separated fields and typed ingredients", () => {
    expect(parseCsv('id,name_en\r\nr1,"Soup, bright"\r\n')).toEqual([
      ["id", "name_en"],
      ["r1", "Soup, bright"],
    ]);
    expect(parseRecipeIngredients("item:wheat:1|category:fruit:2", 2)).toEqual([
      { type: "item", itemId: "wheat", qty: 1 },
      { type: "category", category: "fruit", qty: 2 },
    ]);
  });

  it("updates matching ids without overwriting blank cells and warns on unknown ids", () => {
    const original = makeRecipe({
      id: "r1",
      slug: "original-slug",
      name: { en: "Old name", id: "Nama lama", ja: null },
    });
    const result = importRecipeCsv(
      "id,slug,name_en,name_id,tier,ingredients\r\nr1,original-slug,New name,,simple,item:wheat:1\r\nmissing,missing,Unknown,,,",
      [original],
    );

    expect(result.recipes[0]).toMatchObject({
      slug: "original-slug",
      name: { en: "New name", id: "Nama lama" },
      tier: "simple",
      ingredients: [{ type: "item", itemId: "wheat", qty: 1 }],
    });
    expect(result.updated).toBe(1);
    expect(result.warnings).toEqual(["Row 3: unknown recipe id 'missing'."]);
  });

  it("reports invalid enum values with their CSV row number", () => {
    expect(() =>
      importRecipeCsv(
        "id,slug,tier\r\nr1,first-recipe,mythic",
        [makeRecipe()],
      ),
    ).toThrow("Row 2: invalid tier 'mythic'.");
  });

  it("rejects CSV attempts to change an existing slug", () => {
    expect(() =>
      importRecipeCsv(
        "id,slug,tier\r\nr1,changed-slug,Simple",
        [makeRecipe({ id: "r1" })],
      ),
    ).toThrow("Row 2: slug mismatch for 'r1'; ids and slugs are immutable.");
  });

  it("does not count unchanged CSV values as updates", () => {
    const recipe = makeRecipe({ id: "r1" });
    const result = importRecipeCsv(
      "id,slug,name_en\r\nr1,first-recipe,First Recipe",
      [recipe],
    );

    expect(result.updated).toBe(0);
  });

  it("reports malformed ingredient values with their CSV row number", () => {
    expect(() =>
      importRecipeCsv(
        "id,slug,ingredients\r\nr1,first-recipe,item:wheat:0",
        [makeRecipe({ id: "r1" })],
      ),
    ).toThrow("Row 2: invalid ingredient 'item:wheat:0'.");
  });

  it("reports malformed effects with their CSV row number", () => {
    expect(() => parseRecipeEffects("Power Spread IV", 7)).toThrow(
      "Row 7: invalid effect 'Power Spread IV'.",
    );
  });
});
