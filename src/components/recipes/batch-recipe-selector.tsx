"use client";

import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  ApplianceBadge,
  RecipeImage,
  TierBadge,
} from "@/components/recipes/recipe-components";
import {
  filterBatchRecipes,
  getBatchRecommendations,
  isBatchPortionLimitReached,
} from "@/lib/batch-cooking";
import {
  createRecipeSearchIndex,
  getRecipeFilterOptions,
  searchRecipes,
} from "@/lib/recipe-domain";
import { getRecipeImagePath, getRecipeName } from "@/lib/recipe-format";
import type {
  Locale,
  Recipe,
  RecipeAppliance,
  RecipeCuisine,
  RecipeItem,
  RecipeTier,
} from "@/types/catalog";

const tierMessageKeys: Record<
  RecipeTier,
  | "values.tiers.simple"
  | "values.tiers.signature"
  | "values.tiers.banquet"
  | "values.tiers.secret"
  | "values.tiers.freeCooking"
> = {
  simple: "values.tiers.simple",
  signature: "values.tiers.signature",
  banquet: "values.tiers.banquet",
  secret: "values.tiers.secret",
  free: "values.tiers.freeCooking",
};

const applianceMessageKeys: Record<
  RecipeAppliance,
  "values.appliances.cookingPot" | "values.appliances.blender" | "values.appliances.oven"
> = {
  "cooking-pot": "values.appliances.cookingPot",
  blender: "values.appliances.blender",
  oven: "values.appliances.oven",
};

const cuisineMessageKeys: Record<
  RecipeCuisine,
  "values.cuisines.hexian" | "values.cuisines.norvan" | "values.cuisines.taffean"
> = {
  hexian: "values.cuisines.hexian",
  norvan: "values.cuisines.norvan",
  taffean: "values.cuisines.taffean",
};

const recommendationLabelKeys = {
  recommendedStrength: "planner.recommendedStrength",
  recommendedFewest: "planner.recommendedFewest",
  recommendedUncooked: "planner.recommendedUncooked",
} as const;

function RecipeChoice({
  recipe,
  locale,
  atPortionLimit,
  onAdd,
}: {
  recipe: Recipe;
  locale: Locale;
  atPortionLimit: boolean;
  onAdd: (recipeId: string) => void;
}) {
  const t = useTranslations("recipesPage");
  const name = getRecipeName(recipe, locale);

  return (
    <article className="batch-recipe-choice">
      <span className="batch-recipe-choice-image">
        <RecipeImage alt="" src={getRecipeImagePath(recipe)} />
      </span>
      <div className="batch-recipe-choice-main">
        <strong>{name}</strong>
        <div className="batch-recipe-choice-meta">
          <TierBadge tier={recipe.tier} />
          <ApplianceBadge appliance={recipe.appliance} />
          <span>
            {t("card.strength", {
              strength: recipe.strength === null ? t("card.missingValue") : recipe.strength,
            })}
          </span>
        </div>
      </div>
      <button
        aria-label={
          atPortionLimit
            ? t("planner.portionLimitReachedFor", { name })
            : t("planner.addRecipe", { name })
        }
        className="recipe-icon-button"
        disabled={atPortionLimit}
        onClick={() => onAdd(recipe.id)}
        type="button"
      >
        <Plus aria-hidden="true" size={16} />
      </button>
    </article>
  );
}

export function BatchRecipeSelector({
  recipes,
  items,
  locale,
  cookedRecipeIds,
  plannedPortions,
  onAdd,
}: {
  recipes: Recipe[];
  items: RecipeItem[];
  locale: Locale;
  cookedRecipeIds: string[];
  plannedPortions: Record<string, number>;
  onAdd: (recipeId: string) => void;
}) {
  const t = useTranslations("recipesPage");
  const [query, setQuery] = useState("");
  const [selectedTier, setSelectedTier] = useState("");
  const [selectedAppliance, setSelectedAppliance] = useState("");
  const [selectedEffect, setSelectedEffect] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("");
  const [completeIngredientsOnly, setCompleteIngredientsOnly] = useState(false);

  const searchIndex = useMemo(() => createRecipeSearchIndex(recipes, items), [recipes, items]);
  const options = useMemo(() => getRecipeFilterOptions(recipes), [recipes]);
  const searchedRecipes = useMemo(
    () => searchRecipes(searchIndex, query),
    [searchIndex, query],
  );
  const filteredRecipes = useMemo(
    () =>
      filterBatchRecipes(searchedRecipes, {
        tiers: options.tier.filter((tier) => tier === selectedTier),
        appliances: options.appliance.filter(
          (appliance) => appliance === selectedAppliance,
        ),
        effects: selectedEffect ? [selectedEffect] : [],
        cuisines: options.cuisine.filter((cuisine) => cuisine === selectedCuisine),
        completeIngredientsOnly,
      }),
    [
      searchedRecipes,
      options,
      selectedTier,
      selectedAppliance,
      selectedEffect,
      selectedCuisine,
      completeIngredientsOnly,
    ],
  );
  const recommendations = useMemo(
    () => getBatchRecommendations(recipes, cookedRecipeIds),
    [recipes, cookedRecipeIds],
  );
  const showRecommendations =
    !query.trim() &&
    !selectedTier &&
    !selectedAppliance &&
    !selectedEffect &&
    !selectedCuisine &&
    !completeIngredientsOnly;
  const recommendationChoices = [
    { key: "recommendedStrength" as const, recipe: recommendations.strongest },
    { key: "recommendedFewest" as const, recipe: recommendations.fewestIngredients },
    { key: "recommendedUncooked" as const, recipe: recommendations.neverCooked },
  ]
    .filter((choice) => choice.recipe !== null)
    .filter(
      (choice, index, list) =>
        list.findIndex(({ recipe }) => recipe?.id === choice.recipe?.id) === index,
    )
    .flatMap((choice) => (choice.recipe ? [{ key: choice.key, recipe: choice.recipe }] : []));

  return (
    <section aria-labelledby="batch-selector-title" className="batch-recipe-selector">
      <div className="batch-section-heading">
        <h3 id="batch-selector-title">{t("planner.addRecipesTitle")}</h3>
      </div>
      <label className="batch-recipe-search">
        <span>{t("planner.searchLabel")}</span>
        <span>
          <Search aria-hidden="true" size={15} />
          <input
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder={t("planner.searchPlaceholder")}
            type="search"
            value={query}
          />
        </span>
      </label>

      <div className="batch-recipe-filters">
        <label>
          <span>{t("planner.tierFilter")}</span>
          <select
            onChange={(event) => setSelectedTier(event.currentTarget.value)}
            value={selectedTier}
          >
            <option value="">{t("planner.allOptions")}</option>
            {options.tier.map((tier) => (
              <option key={tier} value={tier}>
                {t(tierMessageKeys[tier])}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{t("planner.applianceFilter")}</span>
          <select
            onChange={(event) => setSelectedAppliance(event.currentTarget.value)}
            value={selectedAppliance}
          >
            <option value="">{t("planner.allOptions")}</option>
            {options.appliance.map((appliance) => (
              <option key={appliance} value={appliance}>
                {t(applianceMessageKeys[appliance])}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{t("planner.effectFilter")}</span>
          <select
            onChange={(event) => setSelectedEffect(event.currentTarget.value)}
            value={selectedEffect}
          >
            <option value="">{t("planner.allOptions")}</option>
            {options.effects.map((effect) => (
              <option key={effect} value={effect}>
                {effect}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{t("planner.cuisineFilter")}</span>
          <select
            onChange={(event) => setSelectedCuisine(event.currentTarget.value)}
            value={selectedCuisine}
          >
            <option value="">{t("planner.allOptions")}</option>
            {options.cuisine.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {t(cuisineMessageKeys[cuisine])}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="batch-complete-filter">
        <input
          checked={completeIngredientsOnly}
          onChange={(event) => setCompleteIngredientsOnly(event.currentTarget.checked)}
          type="checkbox"
        />
        <span>{t("planner.completeIngredientsOnly")}</span>
      </label>

      {showRecommendations ? (
        <section aria-labelledby="batch-recommendations-title">
          <h4 id="batch-recommendations-title">{t("planner.recommendations")}</h4>
          <div className="batch-recipe-choices">
            {recommendationChoices.map(({ key, recipe }) => (
              <div className="batch-recommendation" key={key}>
                <span>{t(recommendationLabelKeys[key])}</span>
                <RecipeChoice
                  atPortionLimit={isBatchPortionLimitReached(
                    plannedPortions[recipe.id] ?? 0,
                  )}
                  locale={locale}
                  onAdd={onAdd}
                  recipe={recipe}
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <div aria-live="polite" className="batch-recipe-results-label">
        {t("planner.resultCount", { count: filteredRecipes.length })}
      </div>
      {filteredRecipes.length ? (
        <div className="batch-recipe-choices">
          {filteredRecipes.slice(0, 20).map((recipe) => (
            <RecipeChoice
              atPortionLimit={isBatchPortionLimitReached(
                plannedPortions[recipe.id] ?? 0,
              )}
              key={recipe.id}
              locale={locale}
              onAdd={onAdd}
              recipe={recipe}
            />
          ))}
        </div>
      ) : (
        <p className="recipe-missing-copy">{t("planner.noMatches")}</p>
      )}
    </section>
  );
}
