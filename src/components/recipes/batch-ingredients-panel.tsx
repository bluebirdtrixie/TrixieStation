"use client";

import { Check, Clipboard, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { IngredientChip } from "@/components/recipes/recipe-components";
import { GenericIngredientPicker } from "@/components/recipes/generic-ingredient-picker";
import { getLocalizedText } from "@/lib/catalog";
import {
  getBatchIngredientGroup,
  type BatchShortage,
} from "@/lib/batch-cooking";
import type { AggregatedIngredient } from "@/lib/recipe-domain";
import type { GenericAllocations } from "@/store/recipe-store";
import type { Locale, RecipeItem } from "@/types/catalog";

const ingredientGroups = ["plants", "seafood", "animals", "other"] as const;
const groupTranslationKeys = {
  plants: "planner.plants",
  seafood: "planner.seafood",
  animals: "planner.animals",
  other: "planner.otherIngredients",
} as const;

const categoryTranslationKeys: Record<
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

function getIngredientName(
  ingredient: AggregatedIngredient,
  items: RecipeItem[],
  locale: Locale,
  t: ReturnType<typeof useTranslations<"recipesPage">>,
): string {
  if (ingredient.type === "category") {
    const key = categoryTranslationKeys[ingredient.category];
    return key ? t(key) : ingredient.category;
  }
  const item = items.find(({ id }) => id === ingredient.itemId);
  return item ? getLocalizedText(item.name, locale) : ingredient.itemId;
}

function StockControl({
  ingredientName,
  stock,
  onChange,
}: {
  ingredientName: string;
  stock: number;
  onChange: (quantity: number) => void;
}) {
  const t = useTranslations("recipesPage");

  return (
    <div className="batch-stock-control">
      <button
        aria-label={t("planner.decreaseStock", { name: ingredientName })}
        className="recipe-icon-button"
        disabled={stock <= 0}
        onClick={() => onChange(stock - 1)}
        type="button"
      >
        <Minus aria-hidden="true" size={14} />
      </button>
      <label>
        <span className="sr-only">
          {t("planner.stockLabel")}: {ingredientName}
        </span>
        <input
          min={0}
          onChange={(event) => onChange(Number(event.currentTarget.value))}
          placeholder={t("planner.stockPlaceholder")}
          type="number"
          value={stock || ""}
        />
      </label>
      <button
        aria-label={t("planner.increaseStock", { name: ingredientName })}
        className="recipe-icon-button"
        onClick={() => onChange(stock + 1)}
        type="button"
      >
        <Plus aria-hidden="true" size={14} />
      </button>
    </div>
  );
}

function StockStatus({ shortage }: { shortage: BatchShortage }) {
  const t = useTranslations("recipesPage");
  return shortage.shortage > 0 ? (
    <span className="batch-shortage">{t("planner.shortage", { count: shortage.shortage })}</span>
  ) : (
    <span className="batch-stock-satisfied">
      <Check aria-hidden="true" size={14} />
      {t("planner.stockEnough")}
    </span>
  );
}

export function BatchIngredientsPanel({
  totals,
  shortages,
  allocations,
  items,
  locale,
  onInventoryChange,
  onAllocationChange,
}: {
  totals: AggregatedIngredient[];
  shortages: BatchShortage[];
  allocations: GenericAllocations;
  items: RecipeItem[];
  locale: Locale;
  onInventoryChange: (key: string, quantity: number) => void;
  onAllocationChange: (category: string, itemId: string, quantity: number) => void;
}) {
  const t = useTranslations("recipesPage");
  const [copyNotice, setCopyNotice] = useState("");

  const specificIngredients = shortages.filter(
    (ingredient): ingredient is Extract<BatchShortage, { type: "item" }> =>
      ingredient.type === "item",
  );
  const genericIngredients = totals.filter(
    (ingredient): ingredient is Extract<AggregatedIngredient, { type: "category" }> =>
      ingredient.type === "category",
  );

  function isGenericSatisfied(ingredient: Extract<AggregatedIngredient, { type: "category" }>) {
    const categoryShortage = shortages.find((entry) => entry.key === ingredient.key);
    if (categoryShortage) return categoryShortage.satisfied;
    const categoryAllocations =
      allocations[ingredient.key] ?? allocations[ingredient.category] ?? {};
    const allocatedRows = Object.keys(categoryAllocations)
      .map((itemId) => shortages.find((entry) => entry.key === `item:${itemId}`))
      .filter((entry): entry is BatchShortage => Boolean(entry));
    return allocatedRows.length > 0 && allocatedRows.every((entry) => entry.satisfied);
  }

  async function copyShortages() {
    const missing = shortages.filter(({ shortage }) => shortage > 0);
    try {
      await navigator.clipboard.writeText(
        missing
          .map(
            (ingredient) =>
              `${getIngredientName(ingredient, items, locale, t)} ×${ingredient.shortage}`,
          )
          .join("\n"),
      );
      setCopyNotice(t("planner.shortageCopySuccess"));
    } catch {
      setCopyNotice(t("planner.copyError"));
    }
  }

  return (
    <section aria-labelledby="batch-ingredients-title" className="batch-ingredients">
      <header className="batch-section-heading">
        <h3 id="batch-ingredients-title">{t("planner.ingredientTotals")}</h3>
        <button
          className="recipe-button"
          disabled={!shortages.some(({ shortage }) => shortage > 0)}
          onClick={() => void copyShortages()}
          type="button"
        >
          <Clipboard aria-hidden="true" size={14} />
          {t("planner.copyShortages")}
        </button>
      </header>

      {!totals.length ? (
        <p className="batch-ingredients-empty">{t("planner.noIngredients")}</p>
      ) : (
        <div className="batch-ingredient-groups">
          {ingredientGroups.map((group) => {
            const groupItems = specificIngredients.filter(
              (ingredient) => getBatchIngredientGroup(ingredient) === group,
            );
            const groupGenerics = genericIngredients
              .filter((ingredient) => getBatchIngredientGroup(ingredient) === group)
              .sort(
                (left, right) =>
                  Number(isGenericSatisfied(left)) - Number(isGenericSatisfied(right)),
              );
            if (!groupItems.length && !groupGenerics.length) return null;

            return (
              <section className="batch-ingredient-group" key={group}>
                <h4>{t(groupTranslationKeys[group])}</h4>
                {groupItems.length ? (
                  <>
                    <h5>{t("planner.specificIngredients")}</h5>
                    <ul>
                      {groupItems.map((ingredient) => {
                        const name = getIngredientName(ingredient, items, locale, t);
                        return (
                          <li
                            className={ingredient.satisfied ? "is-satisfied" : ""}
                            key={ingredient.key}
                          >
                            <IngredientChip
                              ingredient={{
                                type: "item",
                                itemId: ingredient.itemId,
                                qty: ingredient.qty,
                              }}
                              items={items}
                              locale={locale}
                            />
                            <StockControl
                              ingredientName={name}
                              onChange={(quantity) =>
                                onInventoryChange(ingredient.key, quantity)
                              }
                              stock={ingredient.stock}
                            />
                            <StockStatus shortage={ingredient} />
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : null}
                {groupGenerics.length ? (
                  <>
                    <h5>{t("planner.genericIngredients")}</h5>
                    <ul>
                      {groupGenerics.map((ingredient) => {
                        const shortage = shortages.find(
                          (entry) => entry.key === ingredient.key,
                        );
                        const categoryKey = `category:${ingredient.category}`;
                        const categoryAllocations =
                          allocations[categoryKey] ?? allocations[ingredient.category] ?? {};
                        const satisfied = isGenericSatisfied(ingredient);
                        const name = getIngredientName(ingredient, items, locale, t);

                        return (
                          <li
                            className={satisfied ? "is-satisfied" : ""}
                            key={ingredient.key}
                          >
                            <div className="batch-generic-heading">
                              <IngredientChip
                                ingredient={{
                                  type: "category",
                                  category: ingredient.category,
                                  qty: ingredient.qty,
                                }}
                                items={items}
                                locale={locale}
                              />
                              {shortage ? (
                                <>
                                  <StockControl
                                    ingredientName={name}
                                    onChange={(quantity) =>
                                      onInventoryChange(categoryKey, quantity)
                                    }
                                    stock={shortage.stock}
                                  />
                                  <StockStatus shortage={shortage} />
                                </>
                              ) : satisfied ? (
                                <span className="batch-stock-satisfied">
                                  <Check aria-hidden="true" size={14} />
                                  {t("planner.stockEnough")}
                                </span>
                              ) : null}
                            </div>
                            <GenericIngredientPicker
                              allocations={categoryAllocations}
                              category={ingredient.category}
                              items={items}
                              locale={locale}
                              onAllocationChange={(itemId, quantity) =>
                                onAllocationChange(ingredient.category, itemId, quantity)
                              }
                              requiredQuantity={ingredient.qty}
                            />
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : null}
              </section>
            );
          })}
        </div>
      )}
      <p aria-live="polite" className="recipe-status-message" role="status">
        {copyNotice}
      </p>
    </section>
  );
}
