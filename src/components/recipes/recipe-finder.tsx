"use client";

import Fuse from "fuse.js";
import { CookingPot, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { BatchPlannerDrawer } from "@/components/recipes/batch-planner";
import { ApplianceBadge, RecipeImage, TierBadge } from "@/components/recipes/recipe-components";
import { Link } from "@/i18n/navigation";
import { isBatchPortionLimitReached } from "@/lib/batch-cooking";
import { findRecipes } from "@/lib/recipe-domain";
import { getRecipeImagePath, getRecipeName } from "@/lib/recipe-format";
import { useRecipeStore } from "@/store/recipe-store";
import type { Locale, Recipe, RecipeAppliance, RecipeItem } from "@/types/catalog";

const appliances: {
  value: RecipeAppliance;
  message: "values.appliances.cookingPot" | "values.appliances.blender" | "values.appliances.oven";
}[] = [
  { value: "cooking-pot", message: "values.appliances.cookingPot" },
  { value: "blender", message: "values.appliances.blender" },
  { value: "oven", message: "values.appliances.oven" },
];

function FinderResults({
  title,
  recipes,
  locale,
}: {
  title: string;
  recipes: Recipe[];
  locale: Locale;
}) {
  const t = useTranslations("recipesPage");
  return (
    <section aria-label={title} className="finder-result-group">
      <h3>{title}</h3>
      {recipes.length ? (
        <ul>
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <Link href={`/recipes/${recipe.slug}`}>
                <span className="finder-result-image">
                  <RecipeImage alt="" src={getRecipeImagePath(recipe)} />
                </span>
                <span className="finder-result-name">
                  <strong>{getRecipeName(recipe, locale)}</strong>
                  <span>{recipe.unlockLevel === null ? t("card.missingValue") : `${t("detail.unlockLevel")} ${recipe.unlockLevel}`}</span>
                </span>
                <TierBadge tier={recipe.tier} />
                <ApplianceBadge appliance={recipe.appliance} />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="recipe-missing-copy">{t("finder.nothingFound")}</p>
      )}
    </section>
  );
}

export function RecipeFinder({
  recipes,
  items,
  locale,
}: {
  recipes: Recipe[];
  items: RecipeItem[];
  locale: Locale;
}) {
  const t = useTranslations("recipesPage");
  const addBatchRecipe = useRecipeStore((state) => state.addBatchRecipe);
  const batchItems = useRecipeStore((state) => state.batchItems);
  const [query, setQuery] = useState("");
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [selectedAppliances, setSelectedAppliances] = useState<RecipeAppliance[]>([]);
  const cookingLevel = useRecipeStore((state) => state.cookingLevel);
  const setCookingLevel = useRecipeStore((state) => state.setCookingLevel);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [batchNotice, setBatchNotice] = useState<{ added: number; skipped: number } | null>(null);

  const visibleItems = useMemo(() => {
    const search = query.trim();
    if (!search) return items;
    return new Fuse(items, {
      threshold: 0.4,
      ignoreLocation: true,
      keys: ["name.en", "name.id", "name.ja"],
    })
      .search(search)
      .map(({ item }) => item);
  }, [items, query]);
  const itemCategories = useMemo(
    () => new Map(items.map((item) => [item.id, item.categories ?? []])),
    [items],
  );
  const results = useMemo(
    () =>
      findRecipes(
        recipes,
        selectedItemIds,
        itemCategories,
        selectedAppliances,
        cookingLevel,
      ),
    [recipes, selectedItemIds, itemCategories, selectedAppliances, cookingLevel],
  );
  const addableRecipes = results.ready.filter((recipe) => {
    const portions =
      batchItems.find((item) => item.recipeId === recipe.id)?.portions ?? 0;
    return !isBatchPortionLimitReached(portions);
  });

  const toggleItem = (id: string, checked: boolean) =>
    setSelectedItemIds((current) =>
      checked
        ? [...new Set([...current, id])]
        : current.filter((entry) => entry !== id),
    );
  const toggleAppliance = (appliance: RecipeAppliance, checked: boolean) =>
    setSelectedAppliances((current) =>
      checked
        ? [...new Set([...current, appliance])]
        : current.filter((entry) => entry !== appliance),
    );
  const addReadyRecipes = () => {
    if (!results.ready.length) return;
    addableRecipes.forEach(({ id }) => addBatchRecipe(id));
    setBatchNotice({
      added: addableRecipes.length,
      skipped: results.ready.length - addableRecipes.length,
    });
    if (addableRecipes.length) setPlannerOpen(true);
  };

  return (
    <main className="recipe-tools-page page-shell">
      <header className="recipe-tools-heading">
        <p className="recipe-page-kicker">{t("tools.title")}</p>
        <h1>{t("finder.title")}</h1>
        <p>{t("finder.description")}</p>
      </header>
      <div className="recipe-finder-layout">
        <aside className="recipe-finder-controls">
          <label className="recipe-finder-search">
            <span>{t("finder.ingredientSearchLabel")}</span>
            <span className="recipe-finder-input">
              <Search aria-hidden="true" size={15} />
              <input
                onChange={(event) => setQuery(event.currentTarget.value)}
                placeholder={t("finder.ingredientSearchPlaceholder")}
                type="search"
                value={query}
              />
            </span>
          </label>

          <fieldset className="recipe-finder-fieldset">
            <legend>{t("finder.ingredientSearchLabel")}</legend>
            <div className="recipe-finder-item-list">
              {visibleItems.length ? (
                visibleItems.map((item) => (
                  <label className="recipe-finder-option" key={item.id}>
                    <input
                      checked={selectedItemIds.includes(item.id)}
                      onChange={(event) => toggleItem(item.id, event.currentTarget.checked)}
                      type="checkbox"
                    />
                    <span>{item.name[locale] || item.name.en}</span>
                  </label>
                ))
              ) : (
                <p className="recipe-missing-copy">{t("finder.noIngredientMatches")}</p>
              )}
            </div>
          </fieldset>

          {selectedItemIds.length ? (
            <section aria-labelledby="finder-selected-title" className="finder-selected">
              <div>
                <h2 id="finder-selected-title">{t("finder.selectedIngredients")}</h2>
                <button onClick={() => setSelectedItemIds([])} type="button">
                  {t("finder.clearSelection")}
                </button>
              </div>
              <ul>
                {selectedItemIds.map((id) => {
                  const item = items.find((entry) => entry.id === id);
                  return item ? (
                    <li key={id}>{item.name[locale] || item.name.en}</li>
                  ) : null;
                })}
              </ul>
            </section>
          ) : null}

          <fieldset className="recipe-finder-fieldset">
            <legend>{t("finder.applianceLabel")}</legend>
            {appliances.map(({ value, message }) => (
              <label className="recipe-finder-option" key={value}>
                <input
                  checked={selectedAppliances.includes(value)}
                  onChange={(event) => toggleAppliance(value, event.currentTarget.checked)}
                  type="checkbox"
                />
                <CookingPot aria-hidden="true" size={14} />
                <span>{t(message)}</span>
              </label>
            ))}
          </fieldset>

          <label className="recipe-finder-level">
            <span>{t("finder.cookingLevelLabel")}</span>
            <input
              min={1}
              max={10}
              onChange={(event) => setCookingLevel(Number(event.currentTarget.value) || 1)}
              type="number"
              value={cookingLevel}
            />
            <small>{t("finder.cookingLevelHelp")}</small>
          </label>
        </aside>

        <div className="recipe-finder-results">
          <p aria-live="polite" className="finder-skipped-count">
            {t("finder.skipped", { count: results.skippedIncomplete })}
          </p>
          <FinderResults locale={locale} recipes={results.ready} title={t("finder.nowCookable")} />
          <FinderResults locale={locale} recipes={results.missingOne} title={t("finder.missingOne")} />
          <FinderResults locale={locale} recipes={results.tierUnlocks} title={t("finder.tierUnlocks")} />
          <button
            className="recipe-button recipe-button-primary"
            disabled={!results.ready.length}
            onClick={addReadyRecipes}
            type="button"
          >
            <Plus aria-hidden="true" size={15} />
            {t("finder.addAllToBatch")}
          </button>
          {batchNotice ? (
            <p aria-live="polite" className="recipe-status-message" role="status">
              {t("finder.batchAddSummary", batchNotice)}{" "}
              {batchNotice.added ? (
                <Link href="/tools/batch-cooking">{t("planner.openBatchCooking")}</Link>
              ) : null}
            </p>
          ) : null}
          <BatchPlannerDrawer
            items={items}
            locale={locale}
            launcherLabel={t("planner.open")}
            onOpenChange={setPlannerOpen}
            open={plannerOpen}
            recipes={recipes}
          />
        </div>
      </div>
    </main>
  );
}
