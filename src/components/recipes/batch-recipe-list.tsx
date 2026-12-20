"use client";

import {
  ArrowDown,
  ArrowUp,
  CopyPlus,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ApplianceBadge,
  IngredientChip,
  RecipeImage,
  TierBadge,
} from "@/components/recipes/recipe-components";
import { isBatchRecipeLocked } from "@/lib/batch-cooking";
import { getRecipeImagePath, getRecipeName } from "@/lib/recipe-format";
import type { RecipeBatchEntry } from "@/lib/recipe-domain";
import type { Locale, RecipeItem } from "@/types/catalog";

function PortionControl({
  entry,
  locale,
  onChange,
}: {
  entry: RecipeBatchEntry;
  locale: Locale;
  onChange: (recipeId: string, portions: number) => void;
}) {
  const t = useTranslations("recipesPage");
  const [draft, setDraft] = useState(String(entry.portions));
  const [previousPortions, setPreviousPortions] = useState(entry.portions);
  const name = getRecipeName(entry.recipe, locale);

  if (previousPortions !== entry.portions) {
    setPreviousPortions(entry.portions);
    setDraft(String(entry.portions));
  }

  function updateDraft(value: string) {
    setDraft(value);
    if (!/^\d+$/.test(value)) return;
    const portions = Number(value);
    if (portions >= 1 && portions <= 99) onChange(entry.recipe.id, portions);
  }

  function restoreDraft() {
    const portions = Number(draft);
    if (!Number.isInteger(portions) || portions < 1 || portions > 99) {
      setDraft(String(entry.portions));
    }
  }

  return (
    <div className="batch-portions-control">
      <button
        aria-label={t("planner.decreasePortion", { name })}
        className="recipe-icon-button"
        disabled={entry.portions <= 1}
        onClick={() => onChange(entry.recipe.id, entry.portions - 1)}
        type="button"
      >
        <Minus aria-hidden="true" size={13} />
      </button>
      <label>
        <span className="sr-only">{t("planner.portions")}</span>
        <input
          aria-label={t("planner.portionsFor", { name })}
          max={99}
          min={1}
          onBlur={restoreDraft}
          onChange={(event) => updateDraft(event.currentTarget.value)}
          type="number"
          value={draft}
        />
      </label>
      <button
        aria-label={t("planner.increasePortion", { name })}
        className="recipe-icon-button"
        disabled={entry.portions >= 99}
        onClick={() => onChange(entry.recipe.id, entry.portions + 1)}
        type="button"
      >
        <Plus aria-hidden="true" size={13} />
      </button>
    </div>
  );
}

export function BatchRecipeList({
  entries,
  items,
  locale,
  cookingLevel,
  cookedRecipeCounts,
  onPortions,
  onRemove,
  onDuplicate,
  onCookOne,
  onMove,
  onReorder,
}: {
  entries: RecipeBatchEntry[];
  items: RecipeItem[];
  locale: Locale;
  cookingLevel: number;
  cookedRecipeCounts: Record<string, number>;
  onPortions: (recipeId: string, portions: number) => void;
  onRemove: (recipeId: string) => void;
  onDuplicate: (recipeId: string) => void;
  onCookOne: (recipeId: string) => void;
  onMove: (recipeId: string, direction: -1 | 1) => void;
  onReorder: (sourceId: string, targetId: string) => void;
}) {
  const t = useTranslations("recipesPage");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  function move(recipeId: string, direction: -1 | 1) {
    onMove(recipeId, direction);
    setAnnouncement(t("planner.reordered"));
  }

  return (
    <section aria-labelledby="batch-recipes-title" className="batch-planned-recipes">
      <div className="batch-section-heading">
        <h3 id="batch-recipes-title">{t("planner.plannedRecipes")}</h3>
      </div>
      {entries.length ? (
        <div className="batch-planner-recipes">
          {entries.map((entry, index) => {
            const { recipe, portions } = entry;
            const name = getRecipeName(recipe, locale);
            const cookedCount = cookedRecipeCounts[recipe.id] ?? 0;
            return (
              <article
                className="batch-recipe-row"
                draggable
                key={recipe.id}
                onDragEnd={() => setDraggedId(null)}
                onDragOver={(event) => event.preventDefault()}
                onDragStart={() => setDraggedId(recipe.id)}
                onDrop={(event) => {
                  event.preventDefault();
                  if (draggedId && draggedId !== recipe.id) {
                    onReorder(draggedId, recipe.id);
                    setAnnouncement(t("planner.reordered"));
                  }
                  setDraggedId(null);
                }}
              >
                <Link
                  aria-label={name}
                  className="batch-recipe-image"
                  href={`/recipes/${recipe.slug}`}
                >
                  <RecipeImage alt="" src={getRecipeImagePath(recipe)} />
                </Link>
                <div className="batch-recipe-row-main">
                  <Link href={`/recipes/${recipe.slug}`}>{name}</Link>
                  <div className="batch-recipe-row-badges">
                    <TierBadge tier={recipe.tier} />
                    <ApplianceBadge appliance={recipe.appliance} />
                    <span>{t("card.strength", {
                      strength: recipe.strength === null ? t("card.missingValue") : recipe.strength,
                    })}</span>
                  </div>
                  {recipe.effects?.length ? (
                    <ul className="batch-recipe-effects">
                      {recipe.effects.map(({ name: effectName, level, chance }) => (
                        <li
                          key={`${effectName}-${level}`}
                          title={chance ? t("detail.effectChanceTooltip") : undefined}
                        >
                          {effectName} {level}
                          {chance ? ` (${t("planner.chance")})` : ""}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {!recipe.ingredients.length ? (
                    <p className="batch-incomplete-note">{t("planner.dataMissing")}</p>
                  ) : null}
                  {!recipe.verified ? (
                    <p className="batch-incomplete-note">{t("planner.unverified")}</p>
                  ) : null}
                  {isBatchRecipeLocked(recipe, cookingLevel) ? (
                    <p className="batch-incomplete-note">
                      {t("planner.lockedRecipe", { level: recipe.unlockLevel })}
                    </p>
                  ) : null}
                  {recipe.ingredients.length ? (
                    <div
                      aria-label={t("planner.perPortionIngredients")}
                      className="batch-recipe-ingredient-summary"
                    >
                      {recipe.ingredients.map((ingredient, ingredientIndex) => (
                        <IngredientChip
                          compact
                          ingredient={ingredient}
                          items={items}
                          key={`${recipe.id}-${ingredientIndex}`}
                          locale={locale}
                        />
                      ))}
                    </div>
                  ) : null}
                  <div className="batch-recipe-row-controls">
                    <PortionControl entry={entry} locale={locale} onChange={onPortions} />
                    <button
                      aria-label={t("planner.duplicateRecipe", { name })}
                      className="recipe-button batch-duplicate-button"
                      disabled={portions >= 99}
                      onClick={() => onDuplicate(recipe.id)}
                      type="button"
                    >
                      <CopyPlus aria-hidden="true" size={14} />
                      {t("planner.duplicate")}
                    </button>
                    <span className="batch-cooked-count">
                      {t("planner.cookedCount", { count: cookedCount })}
                    </span>
                    <button
                      className="recipe-button"
                      disabled={cookedCount >= 3}
                      onClick={() => onCookOne(recipe.id)}
                      type="button"
                    >
                      {t("planner.cookOnePortion")}
                    </button>
                  </div>
                </div>
                <div className="batch-recipe-row-actions">
                  <button
                    aria-label={t("planner.moveRecipeUp", { name })}
                    className="recipe-icon-button"
                    disabled={index === 0}
                    onClick={() => move(recipe.id, -1)}
                    type="button"
                  >
                    <ArrowUp aria-hidden="true" size={14} />
                  </button>
                  <button
                    aria-label={t("planner.moveRecipeDown", { name })}
                    className="recipe-icon-button"
                    disabled={index === entries.length - 1}
                    onClick={() => move(recipe.id, 1)}
                    type="button"
                  >
                    <ArrowDown aria-hidden="true" size={14} />
                  </button>
                  <button
                    aria-label={t("planner.remove", { name })}
                    className="recipe-icon-button"
                    onClick={() => onRemove(recipe.id)}
                    type="button"
                  >
                    <Trash2 aria-hidden="true" size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="batch-empty-inline">{t("planner.addOne")}</p>
      )}
      <p aria-live="polite" className="sr-only" role="status">{announcement}</p>
    </section>
  );
}
