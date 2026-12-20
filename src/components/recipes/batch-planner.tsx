"use client";

import {
  ArrowDownToLine,
  Clipboard,
  CookingPot,
  Plus,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { BatchRecipeList } from "@/components/recipes/batch-recipe-list";
import { BatchIngredientsPanel } from "@/components/recipes/batch-ingredients-panel";
import { BatchRecipeSelector } from "@/components/recipes/batch-recipe-selector";
import { getLocalizedText } from "@/lib/catalog";
import {
  calculateBatchIngredients,
  calculateBatchShortages,
  isBatchPortionLimitReached,
} from "@/lib/batch-cooking";
import { getRecipeName } from "@/lib/recipe-format";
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
  showSelector = false,
}: {
  recipes: Recipe[];
  items: RecipeItem[];
  locale: Locale;
  onClose?: () => void;
  closeRef?: RefObject<HTMLButtonElement | null>;
  showSelector?: boolean;
}) {
  const t = useTranslations("recipesPage");
  const hasHydrated = useRecipeStore((state) => state.hasHydrated);
  const batchItems = useRecipeStore((state) => state.batchItems);
  const inventory = useRecipeStore((state) => state.inventory);
  const genericAllocations = useRecipeStore((state) => state.genericAllocations);
  const includeReserve = useRecipeStore((state) => state.includeReserve);
  const cookedRecipeCounts = useRecipeStore((state) => state.cookedRecipeCounts);
  const cookedRecipeIds = useRecipeStore((state) => state.cookedRecipeIds);
  const cookingLevel = useRecipeStore((state) => state.cookingLevel);
  const addBatchRecipe = useRecipeStore((state) => state.addBatchRecipe);
  const setPortions = useRecipeStore((state) => state.setPortions);
  const duplicateBatchRecipe = useRecipeStore((state) => state.duplicateBatchRecipe);
  const recordCookedPortion = useRecipeStore((state) => state.recordCookedPortion);
  const moveBatchRecipe = useRecipeStore((state) => state.moveBatchRecipe);
  const removeBatchRecipe = useRecipeStore((state) => state.removeBatchRecipe);
  const setInventory = useRecipeStore((state) => state.setInventory);
  const setGenericAllocation = useRecipeStore((state) => state.setGenericAllocation);
  const clearBatch = useRecipeStore((state) => state.clearBatch);
  const [notice, setNotice] = useState("");

  const entries = batchItems.flatMap((item) => {
    const recipe = recipes.find(({ id }) => id === item.recipeId);
    return recipe ? [{ recipe, portions: item.portions }] : [];
  });
  const totals = calculateBatchIngredients(entries, includeReserve);
  const shortages = calculateBatchShortages(totals, inventory, genericAllocations);
  const itemById = new Map(items.map((item) => [item.id, item]));
  const applianceOrder = ["cooking-pot", "blender", "oven"];
  const groupedRecipes = applianceOrder.map((appliance) => ({
    appliance,
    recipes: entries.filter((entry) => entry.recipe.appliance === appliance),
  }));
  const unassigned = entries.filter((entry) => !entry.recipe.appliance);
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

  function addRecipe(recipeId: string) {
    if (isBatchPortionLimitReached(plannedPortions[recipeId] ?? 0)) {
      setNotice(t("planner.portionLimitReached"));
      return;
    }
    addBatchRecipe(recipeId);
    setNotice(t("planner.addedToBatch"));
  }

  return (
    <section aria-labelledby="batch-planner-title" className="batch-planner-panel">
      <header className="batch-planner-heading">
        <div>
          <p className="recipe-page-kicker">
            {t("planner.plannedCount", { count: entries.length })}
          </p>
          <Heading id="batch-planner-title">{t("planner.title")}</Heading>
          <p>{t("planner.description")}</p>
          <span className="batch-planned-portions">
            {t("planner.portionCount", { count: totalPortions })}
          </span>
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

      {!hasHydrated ? (
        <div aria-busy="true" aria-label={t("planner.loading")} className="batch-planner-skeleton">
          <span />
          <span />
          <span />
        </div>
      ) : (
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
                <div className="batch-appliance-groups">
                  {[...groupedRecipes, { appliance: "", recipes: unassigned }].map(
                    ({ appliance, recipes: applianceRecipes }) =>
                      applianceRecipes.length ? (
                        <section
                          className="batch-appliance-group"
                          key={appliance || "unassigned"}
                        >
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
      <BatchPlannerPanel items={items} locale={locale} recipes={recipes} showSelector />
    </main>
  );
}
