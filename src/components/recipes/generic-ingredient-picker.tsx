"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { IngredientChip } from "@/components/recipes/recipe-components";
import { getLocalizedText } from "@/lib/catalog";
import type { Locale, RecipeItem } from "@/types/catalog";

function normalizeCategory(value: string): string {
  return value.toLowerCase().replace(/[\s_-]+/g, "");
}

export function GenericIngredientPicker({
  category,
  requiredQuantity,
  allocations,
  items,
  locale,
  onAllocationChange,
}: {
  category: string;
  requiredQuantity: number;
  allocations: Record<string, number>;
  items: RecipeItem[];
  locale: Locale;
  onAllocationChange: (itemId: string, quantity: number) => void;
}) {
  const t = useTranslations("recipesPage");
  const candidates = items.filter(({ categories }) =>
    categories?.some(
      (candidate) => normalizeCategory(candidate) === normalizeCategory(category),
    ),
  );
  const allocationEntries = Object.entries(allocations).filter(([, quantity]) => quantity > 0);
  const allocatedQuantity = allocationEntries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const remaining = Math.max(0, requiredQuantity - allocatedQuantity);
  const [selectedItemId, setSelectedItemId] = useState(candidates[0]?.id ?? "");
  const [customItemId, setCustomItemId] = useState("");
  const [quantity, setQuantity] = useState(1);

  function addAllocation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const itemId = (candidates.length ? selectedItemId : customItemId).trim();
    if (!itemId || remaining <= 0) return;
    const amount = Math.min(remaining, Math.max(1, Math.floor(quantity)));
    onAllocationChange(itemId, (allocations[itemId] ?? 0) + amount);
    setCustomItemId("");
    setQuantity(1);
  }

  return (
    <div className="generic-ingredient-picker">
      {allocationEntries.length ? (
        <ul className="generic-allocation-list">
          {allocationEntries.map(([itemId, amount]) => {
            const availableToThisItem = Math.max(
              0,
              requiredQuantity -
                (allocatedQuantity - amount),
            );
            const item = items.find(({ id }) => id === itemId);
            const itemName = item ? getLocalizedText(item.name, locale) : itemId;

            return (
              <li key={itemId}>
                <IngredientChip
                  ingredient={{ type: "item", itemId, qty: amount }}
                  items={items}
                  locale={locale}
                  compact
                />
                <label className="generic-allocation-quantity">
                  <span className="sr-only">
                    {t("planner.allocationFor", { name: itemName })}
                  </span>
                  <input
                    max={availableToThisItem}
                    min={1}
                    onChange={(event) => {
                      const next = Number(event.currentTarget.value);
                      if (Number.isFinite(next)) {
                        onAllocationChange(itemId, Math.min(availableToThisItem, Math.max(1, Math.floor(next))));
                      }
                    }}
                    type="number"
                    value={Math.min(amount, availableToThisItem)}
                  />
                </label>
                <button
                  aria-label={t("planner.removeAllocation", { name: itemName })}
                  className="recipe-icon-button"
                  onClick={() => onAllocationChange(itemId, 0)}
                  type="button"
                >
                  <Trash2 aria-hidden="true" size={14} />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      {remaining > 0 ? (
        <form className="generic-allocation-form" onSubmit={addAllocation}>
          {candidates.length ? (
            <label>
              <span>{t("planner.chooseItem")}</span>
              <select
                onChange={(event) => setSelectedItemId(event.currentTarget.value)}
                value={selectedItemId}
              >
                {candidates.map((item) => (
                  <option key={item.id} value={item.id}>
                    {getLocalizedText(item.name, locale)}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label>
              <span>{t("planner.freeformItem")}</span>
              <input
                onChange={(event) => setCustomItemId(event.currentTarget.value)}
                placeholder={t("planner.freeformPlaceholder")}
                value={customItemId}
              />
            </label>
          )}
          <label>
            <span>{t("planner.allocationQuantity")}</span>
            <input
              max={remaining}
              min={1}
              onChange={(event) => setQuantity(Number(event.currentTarget.value) || 1)}
              type="number"
              value={Math.min(quantity, remaining)}
            />
          </label>
          <button
            className="recipe-button"
            disabled={!(candidates.length ? selectedItemId : customItemId.trim())}
            type="submit"
          >
            <Plus aria-hidden="true" size={14} />
            {t("planner.allocate")}
          </button>
        </form>
      ) : null}
      <p className="generic-allocation-remaining">
        {t("planner.allocationRemaining", { count: remaining })}
      </p>
    </div>
  );
}
