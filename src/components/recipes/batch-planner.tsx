"use client";

import {
  ArrowDownToLine,
  Clipboard,
  CookingPot,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
<<<<<<< Updated upstream
import { Link } from "@/i18n/navigation";
import { RecipeImage } from "@/components/recipes/recipe-components";
import { getLocalizedText } from "@/lib/catalog";
import { aggregateBatchIngredients, isRecipeComplete } from "@/lib/recipe-domain";
import { getRecipeImagePath, getRecipeName } from "@/lib/recipe-format";
=======
import { BatchRecipeList } from "@/components/recipes/batch-recipe-list";
import { BatchCookingMode } from "@/components/recipes/batch-cooking-mode";
import { BatchIngredientsPanel } from "@/components/recipes/batch-ingredients-panel";
import { BatchSummaryPanel } from "@/components/recipes/batch-summary";
import { BatchRecipeSelector } from "@/components/recipes/batch-recipe-selector";
import { getLocalizedText } from "@/lib/catalog";
import {
  calculateBatchIngredients,
  calculateBatchShortages,
  isBatchPortionLimitReached,
  summarizeBatch,
} from "@/lib/batch-cooking";
import { getRecipeName } from "@/lib/recipe-format";
>>>>>>> Stashed changes
import { useRecipeStore } from "@/store/recipe-store";
import type { Locale, Recipe, RecipeItem } from "@/types/catalog";

const categoryMessageKeys: Record<
  string,
  | "values.ingredientCategories.fruit"
  | "values.ingredientCategories.vegetable"
  | "values.ingredientCategories.mushroom"
  | "values.ingredientCategories.grain"
  | "values.ingredientCategories.meat"
  | "values.ingredientCategories.fish"
> = {
  fruit: "values.ingredientCategories.fruit",
  vegetable: "values.ingredientCategories.vegetable",
  mushroom: "values.ingredientCategories.mushroom",
  grain: "values.ingredientCategories.grain",
  meat: "values.ingredientCategories.meat",
  fish: "values.ingredientCategories.fish",
};

function BatchPlannerPanel({
  recipes,
  items,
  locale,
  onClose,
  closeRef,
}: {
  recipes: Recipe[];
  items: RecipeItem[];
  locale: Locale;
  onClose?: () => void;
  closeRef?: RefObject<HTMLButtonElement | null>;
}) {
  const t = useTranslations("recipesPage");
  const hasHydrated = useRecipeStore((state) => state.hasHydrated);
  const batchItems = useRecipeStore((state) => state.batchItems);
  const inventory = useRecipeStore((state) => state.inventory);
  const setPortions = useRecipeStore((state) => state.setPortions);
  const removeBatchRecipe = useRecipeStore((state) => state.removeBatchRecipe);
  const setInventory = useRecipeStore((state) => state.setInventory);
<<<<<<< Updated upstream
=======
  const setGenericAllocation = useRecipeStore((state) => state.setGenericAllocation);
  const setCookingLevel = useRecipeStore((state) => state.setCookingLevel);
  const setIncludeReserve = useRecipeStore((state) => state.setIncludeReserve);
>>>>>>> Stashed changes
  const clearBatch = useRecipeStore((state) => state.clearBatch);
  const [notice, setNotice] = useState("");

  const entries = batchItems.flatMap((item) => {
    const recipe = recipes.find(({ id }) => id === item.recipeId);
    return recipe ? [{ recipe, portions: item.portions }] : [];
  });
<<<<<<< Updated upstream
  const totals = aggregateBatchIngredients(entries);
  const itemById = new Map(items.map((item) => [item.id, item]));
  const applianceOrder = ["cooking-pot", "blender", "oven"];
  const groupedRecipes = applianceOrder.map((appliance) => ({
    appliance,
    recipes: entries.filter((entry) => entry.recipe.appliance === appliance),
  }));
  const unassigned = entries.filter((entry) => !entry.recipe.appliance);
  const progressLabel = t("planner.itemCount", { count: entries.length });
=======
  const totals = calculateBatchIngredients(entries, includeReserve);
  const shortages = calculateBatchShortages(totals, inventory, genericAllocations);
  const summary = summarizeBatch(entries, totals, shortages);
  const itemById = new Map(items.map((item) => [item.id, item]));
  const totalPortions = entries.reduce((sum, entry) => sum + entry.portions, 0);
  const Heading = showSelector ? "h1" : "h2";
  const plannedPortions = Object.fromEntries(
    batchItems.map(({ recipeId, portions }) => [recipeId, portions]),
  );

  function reorderRecipe(sourceId: string, targetId: string) {
    const sourceIndex = entries.findIndex(({ recipe }) => recipe.id === sourceId);
    const targetIndex = entries.findIndex(({ recipe }) => recipe.id === targetId);
    if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return;
    const direction = targetIndex > sourceIndex ? 1 : -1;
    for (let index = sourceIndex; index !== targetIndex; index += direction) {
      moveBatchRecipe(sourceId, direction);
    }
  }
>>>>>>> Stashed changes

  function getIngredientName(entry: (typeof totals)[number]): string {
    if (entry.type === "category") {
      const key = categoryMessageKeys[entry.category];
      return key ? t(key) : entry.category;
    }
    const item = itemById.get(entry.itemId);
    return item ? getLocalizedText(item.name, locale) : entry.itemId;
  }

  async function copyPlan() {
    const lines = [
      ...entries.map(
        ({ recipe, portions }) => `${getRecipeName(recipe, locale)} ×${portions}`,
      ),
      "",
      t("planner.ingredientTotals"),
      ...totals.map((entry) => `${getIngredientName(entry)} ×${entry.qty}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setNotice(t("planner.copySuccess"));
    } catch {
      setNotice(t("planner.copyError"));
    }
  }

  function exportPlan() {
    const file = new Blob(
      [
        JSON.stringify(
          {
            recipes: batchItems,
            ingredients: totals,
          },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "batch-cooking.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section aria-labelledby="batch-planner-title" className="batch-planner-panel">
      <header className="batch-planner-heading">
        <div>
          <p className="recipe-page-kicker">{progressLabel}</p>
          <h2 id="batch-planner-title">{t("planner.title")}</h2>
          <p>{t("planner.description")}</p>
        </div>
        {onClose ? (
          <button
            aria-label={t("planner.close")}
            className="recipe-icon-button"
            onClick={onClose}
            ref={closeRef}
            type="button"
          >
            <X aria-hidden="true" size={17} />
          </button>
        ) : null}
      </header>

      {!hasHydrated || entries.length === 0 ? (
        <div className="batch-planner-empty">
          <CookingPot aria-hidden="true" size={24} />
          <p>{t("planner.empty")}</p>
          <span>{t("planner.addOne")}</span>
        </div>
      ) : (
        <>
<<<<<<< Updated upstream
          <div className="batch-planner-recipes">
            {entries.map(({ recipe, portions }) => {
              const name = getRecipeName(recipe, locale);
              return (
                <article className="batch-recipe-row" key={recipe.id}>
                  <Link
                    aria-label={name}
                    className="batch-recipe-image"
                    href={`/recipes/${recipe.slug}`}
                  >
                    <RecipeImage alt="" src={getRecipeImagePath(recipe)} />
                  </Link>
                  <div className="batch-recipe-row-main">
                    <Link href={`/recipes/${recipe.slug}`}>{name}</Link>
                    {!isRecipeComplete(recipe) ? (
                      <p className="batch-incomplete-note">{t("planner.recipeWarning")}</p>
                    ) : null}
                    <label className="batch-portions-control">
                      <span>{t("planner.portions")}</span>
                      <input
                        min={1}
                        onChange={(event) =>
                          setPortions(recipe.id, Number(event.currentTarget.value))
                        }
                        type="number"
                        value={portions}
                      />
                    </label>
                  </div>
                  <button
                    aria-label={t("planner.remove", { name })}
                    className="recipe-icon-button"
                    onClick={() => removeBatchRecipe(recipe.id)}
                    type="button"
                  >
                    <Trash2 aria-hidden="true" size={15} />
                  </button>
                </article>
              );
            })}
          </div>

          <div className="batch-appliance-groups">
            {[...groupedRecipes, { appliance: "", recipes: unassigned }].map(
              ({ appliance, recipes: applianceRecipes }) =>
                applianceRecipes.length ? (
                  <section className="batch-appliance-group" key={appliance || "unassigned"}>
                    <h3>
                      {appliance
                        ? t("planner.applianceGroup", { appliance })
                        : t("planner.applianceNotListed")}
                    </h3>
                    {applianceRecipes.map(({ recipe, portions }) => (
                      <p key={recipe.id}>
                        {getRecipeName(recipe, locale)} ×{portions}
                      </p>
                    ))}
                  </section>
                ) : null,
            )}
          </div>

          <section aria-labelledby="batch-ingredients-title" className="batch-ingredients">
            <div className="batch-section-heading">
              <h3 id="batch-ingredients-title">{t("planner.ingredientTotals")}</h3>
              <p>{t("planner.selectIngredientWarning")}</p>
            </div>
            {totals.length ? (
              <ul>
                {totals.map((entry) => {
                  const ingredientName = getIngredientName(entry);
                  const stock = inventory[entry.key] ?? 0;
                  const shortage = Math.max(0, entry.qty - stock);
                  return (
                    <li key={entry.key}>
                      <span className="batch-ingredient-name">
                        {entry.type === "category" ? (
                          <span aria-hidden="true" className="generic-ingredient-mark">∿</span>
                        ) : null}
                        {ingredientName}
                        <strong>×{entry.qty}</strong>
                      </span>
                      <label className="batch-stock-input">
                        <span className="sr-only">
                          {t("planner.stockLabel")}: {ingredientName}
                        </span>
                        <input
                          min={0}
                          onChange={(event) =>
                            setInventory(entry.key, Number(event.currentTarget.value))
                          }
                          placeholder={t("planner.stockPlaceholder")}
                          type="number"
                          value={stock || ""}
                        />
                      </label>
                      {shortage > 0 ? (
                        <span className="batch-shortage">
                          {t("planner.shortage", { count: shortage })}
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="recipe-missing-copy">{t("detail.dataNotAvailable")}</p>
            )}
          </section>
=======
          <BatchSummaryPanel
            cookingLevel={cookingLevel}
            includeReserve={includeReserve}
            onCookingLevelChange={setCookingLevel}
            onReserveChange={setIncludeReserve}
            summary={summary}
          />
          <div className={`batch-planner-layout${showSelector ? " has-selector" : ""}`}>
            {showSelector ? (
              <BatchRecipeSelector
                cookedRecipeIds={cookedRecipeIds}
                items={items}
                locale={locale}
                onAdd={addRecipe}
                plannedPortions={plannedPortions}
                recipes={recipes}
              />
            ) : null}
            <div className="batch-planner-plan-area">
              {entries.length ? (
                <>
                  <BatchRecipeList
                    cookedRecipeCounts={cookedRecipeCounts}
                    cookingLevel={cookingLevel}
                    entries={entries}
                    items={items}
                    locale={locale}
                    onCookOne={recordCookedPortion}
                    onDuplicate={duplicateBatchRecipe}
                    onMove={moveBatchRecipe}
                    onPortions={setPortions}
                    onRemove={removeBatchRecipe}
                    onReorder={reorderRecipe}
                  />
                  <BatchCookingMode
                    entries={entries}
                    locale={locale}
                    onComplete={() =>
                      entries.forEach(({ recipe }) => recordCookedPortion(recipe.id))
                    }
                  />
                  <BatchIngredientsPanel
                    allocations={genericAllocations}
                    items={items}
                    locale={locale}
                    onAllocationChange={setGenericAllocation}
                    onInventoryChange={setInventory}
                    shortages={shortages}
                    totals={totals}
                  />
                </>
              ) : (
                <div className="batch-planner-empty">
                  <CookingPot aria-hidden="true" size={24} />
                  <p>{t("planner.empty")}</p>
                  <span>{t("planner.addOne")}</span>
                </div>
              )}
            </div>
          </div>
>>>>>>> Stashed changes
        </>
      )}

      <div className="batch-planner-actions">
        <button
          className="recipe-button"
          disabled={!entries.length}
          onClick={() => void copyPlan()}
          type="button"
        >
          <Clipboard aria-hidden="true" size={15} />
          {t("planner.copy")}
        </button>
        <button
          className="recipe-button"
          disabled={!entries.length}
          onClick={exportPlan}
          type="button"
        >
          <ArrowDownToLine aria-hidden="true" size={15} />
          {t("planner.export")}
        </button>
        <button
          className="recipe-button"
          disabled={!entries.length}
          onClick={clearBatch}
          type="button"
        >
          {t("planner.clear")}
        </button>
      </div>
      <p aria-live="polite" className="recipe-status-message" role="status">
        {notice}
      </p>
    </section>
  );
}

export function BatchPlannerDrawer({
  recipes,
  items,
  locale,
  open: controlledOpen,
  onOpenChange,
  showLauncher = true,
  launcherLabel,
}: {
  recipes: Recipe[];
  items: RecipeItem[];
  locale: Locale;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showLauncher?: boolean;
  launcherLabel?: string;
}) {
  const t = useTranslations("recipesPage");
  const [localOpen, setLocalOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = controlledOpen ?? localOpen;
  const setOpen = useCallback(
    (value: boolean) => {
      setLocalOpen(value);
      onOpenChange?.(value);
    },
    [onOpenChange],
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  return (
    <>
      {showLauncher ? (
        <button
          aria-haspopup="dialog"
          className="recipe-button"
          onClick={() => setOpen(true)}
          type="button"
        >
          <Plus aria-hidden="true" size={15} />
          {launcherLabel ?? t("planner.open")}
        </button>
      ) : null}
      {open ? (
        <div
          className="batch-planner-backdrop"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setOpen(false);
          }}
        >
          <div aria-label={t("planner.title")} aria-modal="true" className="batch-planner-dialog" role="dialog">
            <BatchPlannerPanel
              items={items}
              locale={locale}
              closeRef={closeRef}
              onClose={() => setOpen(false)}
              recipes={recipes}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

export function BatchPlannerPage({
  recipes,
  items,
  locale,
}: {
  recipes: Recipe[];
  items: RecipeItem[];
  locale: Locale;
}) {
  return (
    <main className="recipe-tools-page page-shell">
      <BatchPlannerPanel items={items} locale={locale} recipes={recipes} />
    </main>
  );
}
