import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { isRecipeComplete } from "../src/lib/recipe-domain.ts";
import { recipesSchema } from "../src/lib/recipe-schema.ts";
import type { Recipe, RecipeEffect, RecipeIngredient } from "../src/types/catalog.ts";

const enumValues = {
  tier: ["simple", "signature", "banquet", "secret", "free"],
  appliance: ["cooking-pot", "blender", "oven"],
  quality: ["common", "rare", "stellar"],
  cuisine: ["hexian", "norvan", "taffean"],
  dish_type: [
    "dessert",
    "drink",
    "soup",
    "stew",
    "main-dish",
    "stir-fry",
    "fried-food",
    "grilled-dish",
  ],
  food_category: ["meat", "veggie", "mixed"],
} as const;

export function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  const pushRow = () => {
    row.push(field);
    if (row.some((cell) => cell.trim() !== "")) rows.push(row);
    row = [];
    field = "";
  };

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    if (quoted) {
      if (character === '"' && input[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"' && field === "") {
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n") {
      pushRow();
    } else if (character !== "\r") {
      field += character;
    }
  }

  if (quoted) throw new Error(`CSV row ${rows.length + 1}: unterminated quoted field.`);
  if (field !== "" || row.length) pushRow();
  return rows;
}

export function parseRecipeIngredients(
  value: string,
  rowNumber: number,
): RecipeIngredient[] {
  if (!value.trim()) return [];
  return value.split("|").map((part): RecipeIngredient => {
    const [type, identifier, quantity, ...extra] = part.split(":");
    const qty = Number(quantity);
    if (
      extra.length ||
      !identifier ||
      !Number.isInteger(qty) ||
      qty <= 0 ||
      (type !== "item" && type !== "category")
    ) {
      throw new Error(`Row ${rowNumber}: invalid ingredient '${part}'.`);
    }
    return type === "item"
      ? { type: "item", itemId: identifier, qty }
      : { type: "category", category: identifier, qty };
  });
}

export function parseRecipeEffects(value: string, rowNumber: number): RecipeEffect[] {
  if (!value.trim()) return [];
  return value.split("|").map((part): RecipeEffect => {
    const effect = part.trim().match(/^(.+?)\s+(I|II|III)(?:\s+\(chance\))?$/);
    if (!effect) {
      throw new Error(`Row ${rowNumber}: invalid effect '${part.trim()}'.`);
    }
    return {
      name: effect[1].trim(),
      level: effect[2] as RecipeEffect["level"],
      chance: part.trim().endsWith("(chance)"),
    };
  });
}

function getValue(row: string[], columns: Map<string, number>, key: string): string {
  const index = columns.get(key);
  return index === undefined ? "" : (row[index] ?? "").trim();
}

function validateEnum<Field extends keyof typeof enumValues>(
  rowNumber: number,
  field: Field,
  value: string,
): asserts value is (typeof enumValues)[Field][number] {
  if (value && !(enumValues[field] as readonly string[]).includes(value)) {
    throw new Error(`Row ${rowNumber}: invalid ${field} '${value}'.`);
  }
}

function parseNumber(rowNumber: number, field: string, value: string): number | undefined {
  if (!value) return undefined;
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) {
    throw new Error(`Row ${rowNumber}: invalid ${field} '${value}'.`);
  }
  if (field === "unlock_level" && !Number.isInteger(number)) {
    throw new Error(`Row ${rowNumber}: invalid ${field} '${value}'.`);
  }
  return number;
}

export function importRecipeCsv(csv: string, currentRecipes: readonly Recipe[]) {
  const rows = parseCsv(csv);
  if (!rows.length) throw new Error("CSV is empty.");
  const headers = rows[0].map((header) => header.trim().toLowerCase());
  if (!headers.includes("id")) throw new Error("CSV is missing the required id column.");
  if (new Set(headers).size !== headers.length) throw new Error("CSV has duplicate column names.");

  const columns = new Map(headers.map((header, index) => [header, index]));
  const recipes = currentRecipes.map((recipe) => ({ ...recipe, name: { ...recipe.name } }));
  const byId = new Map(recipes.map((recipe) => [recipe.id, recipe]));
  const warnings: string[] = [];
  let updated = 0;

  rows.slice(1).forEach((row, index) => {
    const rowNumber = index + 2;
    const id = getValue(row, columns, "id");
    if (!id) return;

    const recipe = byId.get(id);
    const slug = getValue(row, columns, "slug");
    if (recipe && slug && slug !== recipe.slug) {
      throw new Error(`Row ${rowNumber}: slug mismatch for '${id}'; ids and slugs are immutable.`);
    }

    let changed = false;
    for (const field of ["tier", "appliance", "quality"] as const) {
      const value = getValue(row, columns, field);
      if (value) {
        validateEnum(rowNumber, field, value);
        if (recipe && recipe[field] !== value) {
          if (field === "tier") recipe.tier = value as Recipe["tier"];
          else if (field === "appliance") recipe.appliance = value as Recipe["appliance"];
          else recipe.quality = value as Recipe["quality"];
          changed = true;
        }
      }
    }

    const nameFields = [
      ["name_en", "en"],
      ["name_id", "id"],
      ["name_ja", "ja"],
    ] as const;
    for (const [column, locale] of nameFields) {
      const value = getValue(row, columns, column);
      if (recipe && value && recipe.name[locale] !== value) {
        recipe.name[locale] = value;
        changed = true;
      }
    }

    const cuisine = getValue(row, columns, "cuisine");
    if (cuisine) {
      validateEnum(rowNumber, "cuisine", cuisine);
      if (recipe && recipe.cuisine !== cuisine) {
        recipe.cuisine = cuisine;
        changed = true;
      }
    }

    const dishType = getValue(row, columns, "dish_type");
    if (dishType) {
      validateEnum(rowNumber, "dish_type", dishType);
      if (recipe && recipe.dishType !== dishType) {
        recipe.dishType = dishType;
        changed = true;
      }
    }

    const foodCategory = getValue(row, columns, "food_category");
    if (foodCategory) {
      validateEnum(rowNumber, "food_category", foodCategory);
      if (recipe && recipe.foodCategory !== foodCategory) {
        recipe.foodCategory = foodCategory;
        changed = true;
      }
    }

    for (const [column, field] of [
      ["unlock_level", "unlockLevel"],
      ["strength", "strength"],
      ["sell_price", "sellPrice"],
    ] as const) {
      const value = getValue(row, columns, column);
      const parsed = parseNumber(rowNumber, column, value);
      if (recipe && parsed !== undefined && recipe[field] !== parsed) {
        recipe[field] = parsed;
        changed = true;
      }
    }

    const ingredients = getValue(row, columns, "ingredients");
    if (recipe && ingredients) {
      const parsed = parseRecipeIngredients(ingredients, rowNumber);
      if (JSON.stringify(recipe.ingredients) !== JSON.stringify(parsed)) {
        recipe.ingredients = parsed;
        changed = true;
      }
    }

    const effect = getValue(row, columns, "effect");
    if (recipe && effect) {
      const parsed = parseRecipeEffects(effect, rowNumber);
      if (JSON.stringify(recipe.effects) !== JSON.stringify(parsed)) {
        recipe.effects = parsed;
        changed = true;
      }
    } else if (effect) {
      parseRecipeEffects(effect, rowNumber);
    }

    const lovedBy = getValue(row, columns, "loved_by");
    if (recipe && lovedBy) {
      const parsed = lovedBy.split("|").map((id) => id.trim()).filter(Boolean);
      if (JSON.stringify(recipe.lovedBy) !== JSON.stringify(parsed)) {
        recipe.lovedBy = parsed;
        changed = true;
      }
    }

    const verified = getValue(row, columns, "verified").toLowerCase();
    if (verified && verified !== "true" && verified !== "false") {
      throw new Error(`Row ${rowNumber}: invalid verified value '${verified}'.`);
    }
    if (recipe && verified && recipe.verified !== (verified === "true")) {
      recipe.verified = verified === "true";
      changed = true;
    }

    if (!recipe) {
      warnings.push(`Row ${rowNumber}: unknown recipe id '${id}'.`);
    } else if (changed) {
      updated += 1;
    }
  });

  recipesSchema.parse(recipes);
  return {
    recipes,
    updated,
    warnings,
    incomplete: recipes.filter((recipe) => !isRecipeComplete(recipe)).length,
  };
}

async function runImport() {
  const dataPath = resolve("data/recipes.json");
  const csvPath = resolve("data/recipes.seed.csv");
  const current = recipesSchema.parse(JSON.parse(await readFile(dataPath, "utf8")));
  const result = importRecipeCsv(await readFile(csvPath, "utf8"), current);

  await writeFile(dataPath, `${JSON.stringify(result.recipes, null, 2)}\n`);
  result.warnings.forEach((warning) => console.warn(warning));
  console.log(
    `Updated ${result.updated} recipes; ${result.incomplete} still incomplete.`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runImport().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
