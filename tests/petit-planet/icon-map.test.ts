import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { buildIconMap } from "../../scripts/build-icon-map.ts";
import { getRecipeIngredientIconPath } from "../../src/lib/recipe-icons.ts";
import type { RecipeIconMap } from "../../src/types/catalog.ts";

async function withRoot(run: (root: string) => Promise<void>) {
  const root = await mkdtemp(join(tmpdir(), "trixie-icon-map-"));
  try {
    await run(root);
  } finally {
    await rm(root, { force: true, recursive: true });
  }
}

async function addImage(root: string, folder: string, filename: string) {
  const directory = join(root, "public", "images", folder);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, filename), "");
}

test("normalizes icon names and resolves crop, material, and item folder priority", async () => {
  await withRoot(async (root) => {
    await addImage(root, "crops", "BambooShoot.webp");
    await addImage(root, "materials", "Gold_flux_Ore.webp");
    await addImage(root, "items", "GoldFluxOre.webp");
    await addImage(root, "crops", "Duplicate.webp");
    await addImage(root, "materials", "duplicate.webp");
    await addImage(root, "items", "DUPLICATE.webp");

    const result = await buildIconMap(
      root,
      ["bamboo-shoot", "gold flux ore", "duplicate"],
      [],
    );

    assert.deepEqual(result.iconMap.items, {
      "bamboo-shoot": "/images/crops/BambooShoot.webp",
      "gold flux ore": "/images/materials/Gold_flux_Ore.webp",
      duplicate: "/images/crops/Duplicate.webp",
    });
    assert.deepEqual(result.report.missingItemIds, []);
  });
});

test("uses category icons first and falls back to the same item icon", async () => {
  await withRoot(async (root) => {
    await addImage(root, "crops", "Cabbage.webp");
    await addImage(root, "crops", "Fruit.webp");
    await addImage(root, "categories", "Fruit.webp");

    const result = await buildIconMap(
      root,
      ["cabbage", "fruit"],
      ["fruit", "cabbage", "unknown"],
    );

    assert.equal(result.iconMap.categories.fruit, "/images/categories/Fruit.webp");
    assert.equal(result.iconMap.items.fruit, "/images/crops/Fruit.webp");
    assert.equal(result.iconMap.categories.cabbage, "/images/crops/Cabbage.webp");
    assert.equal(
      getRecipeIngredientIconPath(result.iconMap, {
        type: "category",
        category: "cabbage",
        qty: 1,
      }),
      "/images/crops/Cabbage.webp",
    );
    assert.equal(
      getRecipeIngredientIconPath(result.iconMap, {
        type: "item",
        itemId: "cabbage",
        qty: 1,
      }),
      "/images/crops/Cabbage.webp",
    );
    assert.deepEqual(result.report.categoryFallbacks, ["cabbage"]);
    assert.deepEqual(result.report.missingCategoryIds, ["unknown"]);
  });
});

test("reports missing icons and unmatched image files while ignoring non-image files", async () => {
  await withRoot(async (root) => {
    await addImage(root, "materials", "not-a-material.png");
    await addImage(root, "items", ".gitkeep");

    const result = await buildIconMap(root, ["missing-item"], ["missing-category"]);

    assert.deepEqual(result.report.missingItemIds, ["missing-item"]);
    assert.deepEqual(result.report.missingCategoryIds, ["missing-category"]);
    assert.deepEqual(result.report.unmatchedFiles, [
      "materials/not-a-material.png",
    ]);
  });
});

test("generated icon map paths point to files under public/images", () => {
  const iconMap = JSON.parse(
    readFileSync(new URL("../../data/icon-map.json", import.meta.url), "utf8"),
  ) as RecipeIconMap;

  for (const [id, path] of Object.entries({
    ...iconMap.items,
    ...iconMap.categories,
  })) {
    assert.ok(
      existsSync(new URL(`../../public${path}`, import.meta.url)),
      `${id} icon path ${path} should exist`,
    );
  }
});
