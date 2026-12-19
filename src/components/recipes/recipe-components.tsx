"use client";

import {
  Blend,
  ChefHat,
  CookingPot,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { getLocalizedText } from "@/lib/catalog";
import { getRecipeImagePath, getRecipeName } from "@/lib/recipe-format";
import { getRecipeIngredientIconPath } from "@/lib/recipe-icons";
import type {
  Locale,
  Recipe,
  RecipeAppliance,
  RecipeCuisine,
  RecipeDishType,
  RecipeIconMap,
  RecipeIngredient,
  RecipeItem,
  RecipeQuality,
  RecipeTier,
} from "@/types/catalog";
import iconMapData from "../../../data/icon-map.json";

const recipeIconMap: RecipeIconMap = iconMapData;
const tierKeys: Record<
  NonNullable<RecipeTier>,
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

const applianceKeys: Record<
  NonNullable<RecipeAppliance>,
  "values.appliances.cookingPot" | "values.appliances.blender" | "values.appliances.oven"
> = {
  "cooking-pot": "values.appliances.cookingPot",
  blender: "values.appliances.blender",
  oven: "values.appliances.oven",
};

const qualityKeys: Record<
  NonNullable<RecipeQuality>,
  "values.qualities.common" | "values.qualities.rare" | "values.qualities.stellar"
> = {
  common: "values.qualities.common",
  rare: "values.qualities.rare",
  stellar: "values.qualities.stellar",
};

const applianceIcons = {
  "cooking-pot": CookingPot,
  blender: Blend,
  oven: ChefHat,
} satisfies Record<NonNullable<RecipeAppliance>, typeof CookingPot>;

const cuisineKeys: Record<
  RecipeCuisine,
  "values.cuisines.hexian" | "values.cuisines.norvan" | "values.cuisines.taffean"
> = {
  hexian: "values.cuisines.hexian",
  norvan: "values.cuisines.norvan",
  taffean: "values.cuisines.taffean",
};

const dishTypeKeys: Record<
  RecipeDishType,
  | "values.dishTypes.dessert"
  | "values.dishTypes.drink"
  | "values.dishTypes.soup"
  | "values.dishTypes.stew"
  | "values.dishTypes.mainDish"
  | "values.dishTypes.stirFry"
  | "values.dishTypes.friedFood"
  | "values.dishTypes.grilledDish"
> = {
  dessert: "values.dishTypes.dessert",
  drink: "values.dishTypes.drink",
  soup: "values.dishTypes.soup",
  stew: "values.dishTypes.stew",
  "main-dish": "values.dishTypes.mainDish",
  "stir-fry": "values.dishTypes.stirFry",
  "fried-food": "values.dishTypes.friedFood",
  "grilled-dish": "values.dishTypes.grilledDish",
};

const ingredientCategoryKeys: Record<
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

export function RecipeImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      alt={alt}
      className={className}
      fill
      onError={() => setFailed(true)}
      sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 320px"
      src={failed ? "/images/placeholder.svg" : src}
    />
  );
}

export function TierBadge({ tier }: { tier: RecipeTier | null }) {
  const t = useTranslations("recipesPage");
  if (!tier) return null;
  return <span className="recipe-badge recipe-tier">{t(tierKeys[tier])}</span>;
}

export function QualityBadge({ quality }: { quality: RecipeQuality | null }) {
  const t = useTranslations("recipesPage");
  if (!quality) return null;
  return (
    <span className={`recipe-badge recipe-quality recipe-quality-${quality.toLowerCase()}`}>
      {t(qualityKeys[quality])}
    </span>
  );
}

export function ApplianceBadge({ appliance }: { appliance: RecipeAppliance | null }) {
  const t = useTranslations("recipesPage");
  if (!appliance) return null;
  const Icon = applianceIcons[appliance];
  return (
    <span className="recipe-appliance">
      <Icon aria-hidden="true" size={14} />
      {t(applianceKeys[appliance])}
    </span>
  );
}

export function CuisineLabel({ cuisine }: { cuisine: RecipeCuisine | null }) {
  const t = useTranslations("recipesPage");
  return cuisine ? t(cuisineKeys[cuisine]) : t("card.missingValue");
}

export function DishTypeLabel({ dishType }: { dishType: RecipeDishType | null }) {
  const t = useTranslations("recipesPage");
  return dishType ? t(dishTypeKeys[dishType]) : t("card.missingValue");
}

export function IngredientChip({
  ingredient,
  items,
  locale,
  compact = false,
}: {
  ingredient: RecipeIngredient;
  items: RecipeItem[];
  locale: Locale;
  compact?: boolean;
}) {
  const t = useTranslations("recipesPage");
  if (ingredient.type === "category") {
    const iconPath = getRecipeIngredientIconPath(recipeIconMap, ingredient);
    const key = ingredient.category.replace(/[^a-zA-Z]/g, "");
    const messageKey = ingredientCategoryKeys[key];
    const label = messageKey ? t(messageKey) : ingredient.category;
    return (
      <span className={`ingredient-chip is-generic ${compact ? "is-compact" : ""}`}>
        {iconPath ? (
          <span className="ingredient-chip-icon">
            <RecipeImage alt="" src={iconPath} />
          </span>
        ) : (
          <span aria-hidden="true" className="generic-ingredient-mark">∿</span>
        )}
        <span>{label}</span>
        {!compact ? <span className="ingredient-quantity">×{ingredient.qty}</span> : null}
      </span>
    );
  }

  const item = items.find(({ id }) => id === ingredient.itemId);
  const itemName = item ? getLocalizedText(item.name, locale) : ingredient.itemId;
  const iconPath = getRecipeIngredientIconPath(recipeIconMap, ingredient);
  const content = (
    <>
      {iconPath ? (
        <span className="ingredient-chip-icon">
          <RecipeImage alt="" src={iconPath} />
        </span>
      ) : null}
      <span>{itemName}</span>
      {!compact ? <span className="ingredient-quantity">×{ingredient.qty}</span> : null}
    </>
  );

  return item ? (
    <Link
      aria-label={itemName}
      className={`ingredient-chip ${compact ? "is-compact" : ""}`}
      href={`/items/${item.slug}`}
    >
      {content}
    </Link>
  ) : (
    <span className={`ingredient-chip ${compact ? "is-compact" : ""}`}>{content}</span>
  );
}

export function RecipeCard({
  recipe,
  items,
  locale,
}: {
  recipe: Recipe;
  items: RecipeItem[];
  locale: Locale;
}) {
  const t = useTranslations("recipesPage");
  const name = getRecipeName(recipe, locale);

  return (
    <article className="recipe-card">
      <Link
        aria-label={t("card.openDetails", { name })}
        className="recipe-card-image"
        href={`/recipes/${recipe.slug}`}
      >
        <RecipeImage alt={name} src={getRecipeImagePath(recipe)} />
      </Link>
      <div className="recipe-card-content">
        <div className="recipe-card-badges">
          <TierBadge tier={recipe.tier} />
          <QualityBadge quality={recipe.quality} />
          <span
            aria-label={t("card.strength", {
              strength: recipe.strength ?? t("card.missingValue"),
            })}
            className="recipe-badge recipe-strength"
          >
            <Zap aria-hidden="true" size={12} />
            {recipe.strength ?? t("card.missingValue")}
          </span>
        </div>
        <h2 className="recipe-card-title">
          <Link href={`/recipes/${recipe.slug}`}>{name}</Link>
        </h2>
        {recipe.appliance ? (
          <div className="recipe-card-meta">
            <ApplianceBadge appliance={recipe.appliance} />
          </div>
        ) : null}
        <div className="recipe-card-ingredients">
          {recipe.ingredients.length ? (
            recipe.ingredients.slice(0, 3).map((ingredient, index) => (
              <IngredientChip
                compact
                ingredient={ingredient}
                items={items}
                key={`${recipe.id}-${index}`}
                locale={locale}
              />
            ))
          ) : (
            <span className="recipe-missing-copy">{t("card.noIngredients")}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function RecipeTable({
  recipes,
  locale,
}: {
  recipes: Recipe[];
  locale: Locale;
}) {
  const t = useTranslations("recipesPage");

  return (
    <div className="recipe-table-wrap">
      <table className="recipe-table">
        <thead>
          <tr>
            <th scope="col">{t("table.name")}</th>
            <th scope="col">{t("table.tier")}</th>
            <th scope="col">{t("table.quality")}</th>
            <th scope="col">{t("table.appliance")}</th>
            <th scope="col">{t("table.ingredients")}</th>
            <th scope="col">{t("table.strength")}</th>
            <th scope="col">{t("table.sellPrice")}</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map((recipe) => {
            const name = getRecipeName(recipe, locale);
            return (
              <tr key={recipe.id}>
                <th scope="row">
                  <Link href={`/recipes/${recipe.slug}`}>{name}</Link>
                </th>
                <td><TierBadge tier={recipe.tier} /></td>
                <td><QualityBadge quality={recipe.quality} /></td>
                <td><ApplianceBadge appliance={recipe.appliance} /></td>
                <td>
                  {recipe.ingredients.length ? (
                    <span className="recipe-table-ingredient-count">
                      {t("card.ingredientCount", { count: recipe.ingredients.length })}
                    </span>
                  ) : (
                    t("card.missingValue")
                  )}
                </td>
                <td>{recipe.strength ?? t("card.missingValue")}</td>
                <td>
                  {recipe.sellPrice === null
                    ? t("card.missingValue")
                    : `${recipe.sellPrice} ${t("detail.dough")}`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
