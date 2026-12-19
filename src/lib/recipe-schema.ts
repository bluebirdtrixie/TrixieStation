import { z } from "zod";

const ingredientSchema = z.discriminatedUnion("type", [
  z
    .object({
      type: z.literal("item"),
      itemId: z.string().min(1),
      qty: z.number().int().positive(),
      raw: z.string().optional(),
      quality: z.string().optional(),
    })
    .strict(),
  z
    .object({
      type: z.literal("category"),
      category: z.string().min(1),
      qty: z.number().int().positive(),
      raw: z.string().optional(),
      quality: z.string().optional(),
    })
    .strict(),
]);

const effectSchema = z
  .object({
    name: z.string().min(1),
    level: z.enum(["I", "II", "III"]),
    chance: z.boolean(),
  })
  .strict();

const instructionsSchema = z
  .object({
    en: z.array(z.string()),
    id: z.array(z.string()),
    ja: z.array(z.string()),
  })
  .strict();

const localizedTextSchema = z
  .object({
    en: z.string(),
    id: z.string().optional(),
    ja: z.string().optional(),
  })
  .strict();

export const recipeSchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().min(1),
    name: z
      .object({
        en: z.string().min(1),
        id: z.string().nullable(),
        ja: z.string().nullable(),
      })
      .strict(),
    image: z.string().min(1),
    tier: z.enum(["simple", "signature", "banquet", "secret", "free"]).nullable(),
    unlockLevel: z.number().int().nonnegative().nullable(),
    appliance: z.enum(["cooking-pot", "blender", "oven"]).nullable(),
    quality: z.enum(["common", "rare", "stellar"]).nullable(),
    cuisine: z.enum(["hexian", "norvan", "taffean"]).nullable(),
    dishType: z
      .enum([
        "dessert",
        "drink",
        "soup",
        "stew",
        "main-dish",
        "stir-fry",
        "fried-food",
        "grilled-dish",
      ])
      .nullable(),
    strength: z.number().finite().nullable(),
    sellPrice: z.number().finite().nonnegative().nullable(),
    ingredients: z.array(ingredientSchema).nullable().transform((value) => value ?? []),
    likedBy: z.array(z.string()).nullable().transform((value) => value ?? []),
    lovedBy: z.array(z.string()).nullable().transform((value) => value ?? []),
    verified: z.boolean(),
    unlockMethod: localizedTextSchema.nullable(),
    notes: z.string().nullable(),
    dataSource: z.string().nullable(),
    howToMake: instructionsSchema,
    foodCategory: z.enum(["meat", "veggie", "mixed"]).nullable().optional().transform((value) => value ?? null),
    effects: z.array(effectSchema).nullable().optional().transform((value) => value ?? null),
    recipeFrom: z.string().nullable().optional().transform((value) => value ?? null),
    detailSource: z.string().nullable().optional().transform((value) => value ?? null),
  })
  .strict();

export const recipesSchema = z.array(recipeSchema).superRefine((recipes, context) => {
  const ids = new Set<string>();
  const slugs = new Set<string>();

  recipes.forEach((recipe, index) => {
    if (ids.has(recipe.id)) {
      context.addIssue({
        code: "custom",
        message: `Duplicate recipe id: ${recipe.id}`,
        path: [index, "id"],
      });
    }
    if (slugs.has(recipe.slug)) {
      context.addIssue({
        code: "custom",
        message: `Duplicate recipe slug: ${recipe.slug}`,
        path: [index, "slug"],
      });
    }
    ids.add(recipe.id);
    slugs.add(recipe.slug);
  });
});
