import { readdir, readFile, writeFile } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { RecipeIconMap, RecipeIngredient } from "../src/types/catalog.ts";

const itemFolders = ["crops", "materials", "items"] as const;
const imageExtension = /\.(?:avif|gif|jpe?g|png|svg|webp)$/i;

export interface IconMapBuildReport {
  foundItemIds: string[];
  missingItemIds: string[];
  foundCategoryIds: string[];
  categoryFallbacks: string[];
  missingCategoryIds: string[];
  unmatchedFiles: string[];
}

export interface IconMapBuildResult {
  iconMap: RecipeIconMap;
  report: IconMapBuildReport;
}

export function normalizeIconName(value: string): string {
  return value.toLocaleLowerCase().replace(/[-_\s]/g, "");
}

function isMissingDirectory(error: unknown): boolean {
  return (
    error instanceof Error &&
    "code" in error &&
    error.code === "ENOENT"
  );
}

async function listImageFiles(rootDir: string, folder: string): Promise<string[]> {
  try {
    const entries = await readdir(join(rootDir, "public", "images", folder), {
      withFileTypes: true,
    });
    return entries
      .filter((entry) => entry.isFile() && imageExtension.test(entry.name))
      .map(({ name }) => name)
      .sort((left, right) => left.localeCompare(right));
  } catch (error) {
    if (isMissingDirectory(error)) return [];
    throw error;
  }
}

function groupByNormalizedName(ids: readonly string[]): Map<string, string[]> {
  const grouped = new Map<string, string[]>();
  for (const id of ids) {
    const normalized = normalizeIconName(id);
    if (!normalized) continue;
    const matchingIds = grouped.get(normalized) ?? [];
    matchingIds.push(id);
    grouped.set(normalized, matchingIds);
  }
  return grouped;
}

function getImageName(filename: string): string {
  return filename.slice(0, -extname(filename).length);
}

export async function buildIconMap(
  rootDir: string,
  sourceItemIds: readonly string[],
  sourceCategoryIds: readonly string[],
): Promise<IconMapBuildResult> {
  const itemIds = [...new Set(sourceItemIds)].sort((left, right) =>
    left.localeCompare(right),
  );
  const categoryIds = [...new Set(sourceCategoryIds)].sort((left, right) =>
    left.localeCompare(right),
  );
  const itemIdsByName = groupByNormalizedName(itemIds);
  const categoryIdsByName = groupByNormalizedName(categoryIds);
  const itemIcons: Record<string, string> = {};
  const categoryIcons: Record<string, string> = {};
  const unmatchedFiles = new Set<string>();

  for (const folder of itemFolders) {
    const files = await listImageFiles(rootDir, folder);
    for (const filename of files) {
      const matchingIds = itemIdsByName.get(
        normalizeIconName(getImageName(filename)),
      );
      if (!matchingIds) {
        unmatchedFiles.add(`${folder}/${filename}`);
        continue;
      }

      for (const id of matchingIds) {
        itemIcons[id] ??= `/images/${folder}/${filename}`;
      }
    }
  }

  const categoryFiles = await listImageFiles(rootDir, "categories");
  for (const filename of categoryFiles) {
    const matchingIds = categoryIdsByName.get(
      normalizeIconName(getImageName(filename)),
    );
    if (!matchingIds) {
      unmatchedFiles.add(`categories/${filename}`);
      continue;
    }

    for (const id of matchingIds) {
      categoryIcons[id] ??= `/images/categories/${filename}`;
    }
  }

  const itemIconsByName = new Map<string, string>();
  for (const id of itemIds) {
    const iconPath = itemIcons[id];
    if (iconPath) itemIconsByName.set(normalizeIconName(id), iconPath);
  }

  const categoryFallbacks: string[] = [];
  for (const id of categoryIds) {
    if (categoryIcons[id]) continue;
    const fallback = itemIconsByName.get(normalizeIconName(id));
    if (fallback) {
      categoryIcons[id] = fallback;
      categoryFallbacks.push(id);
    }
  }

  const iconMap: RecipeIconMap = {
    items: itemIcons,
    categories: categoryIcons,
  };
  const report: IconMapBuildReport = {
    foundItemIds: itemIds.filter((id) => Boolean(itemIcons[id])),
    missingItemIds: itemIds.filter((id) => !itemIcons[id]),
    foundCategoryIds: categoryIds.filter((id) => Boolean(categoryIcons[id])),
    categoryFallbacks,
    missingCategoryIds: categoryIds.filter((id) => !categoryIcons[id]),
    unmatchedFiles: [...unmatchedFiles].sort((left, right) =>
      left.localeCompare(right),
    ),
  };

  return { iconMap, report };
}

interface ItemRecord {
  id: string;
}

interface RecipeRecord {
  ingredients: RecipeIngredient[];
}

function printReport(result: IconMapBuildResult) {
  const { iconMap, report } = result;
  const printList = (label: string, values: readonly string[]) => {
    console.log(`${label} (${values.length}):`);
    console.log(values.length ? values.map((value) => `  - ${value}`).join("\n") : "  - none");
  };

  printList(
    "Found item icons",
    report.foundItemIds.map((id) => `${id} -> ${iconMap.items[id]}`),
  );
  printList(
    "Found category icons",
    report.foundCategoryIds.map((id) => `${id} -> ${iconMap.categories[id]}`),
  );
  printList("Category icons using item fallback", report.categoryFallbacks);
  printList("Missing item icons", report.missingItemIds);
  printList("Missing category icons", report.missingCategoryIds);
  printList(
    "Unmatched image files",
    report.unmatchedFiles.map((file) => `public/images/${file}`),
  );
}

async function runBuildIconMap() {
  const rootDir = resolve(fileURLToPath(new URL("..", import.meta.url)));
  const [itemData, recipeData] = await Promise.all([
    readFile(join(rootDir, "data/items.json"), "utf8"),
    readFile(join(rootDir, "data/recipes.json"), "utf8"),
  ]);
  const items = JSON.parse(itemData) as ItemRecord[];
  const recipes = JSON.parse(recipeData) as RecipeRecord[];
  const itemIds = new Set(items.map(({ id }) => id));
  const categoryIds = new Set<string>();

  for (const recipe of recipes) {
    for (const ingredient of recipe.ingredients) {
      if (ingredient.type === "item") {
        itemIds.add(ingredient.itemId);
      } else {
        categoryIds.add(ingredient.category);
      }
    }
  }

  const result = await buildIconMap(
    rootDir,
    [...itemIds],
    [...categoryIds],
  );
  await writeFile(
    join(rootDir, "data/icon-map.json"),
    `${JSON.stringify(result.iconMap, null, 2)}\n`,
  );
  printReport(result);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runBuildIconMap().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
