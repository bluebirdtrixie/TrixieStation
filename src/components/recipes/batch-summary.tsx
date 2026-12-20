"use client";

import { useTranslations } from "next-intl";
import type { BatchSummary } from "@/lib/batch-cooking";

export function BatchSummaryPanel({
  summary,
  cookingLevel,
  includeReserve,
  onCookingLevelChange,
  onReserveChange,
}: {
  summary: BatchSummary;
  cookingLevel: number;
  includeReserve: boolean;
  onCookingLevelChange: (level: number) => void;
  onReserveChange: (includeReserve: boolean) => void;
}) {
  const t = useTranslations("recipesPage");
  const metrics = [
    { label: t("planner.totalDishes"), value: summary.totalPortions },
    {
      label: t("planner.strengthRestored"),
      value: summary.totalStrength ?? t("card.missingValue"),
    },
    {
      label: t("planner.totalSellPrice"),
      value: summary.totalSellPrice ?? t("card.missingValue"),
    },
    { label: t("planner.ingredientKinds"), value: summary.ingredientTypeCount },
    { label: t("planner.shortageKinds"), value: summary.shortageTypeCount },
  ];

  return (
    <section aria-labelledby="batch-summary-title" className="batch-summary">
      <div className="batch-summary-heading">
        <h2 id="batch-summary-title">{t("planner.summaryTitle")}</h2>
        <div className="batch-summary-settings">
          <label>
            <span>{t("planner.cookingLevelLabel")}</span>
            <input
              aria-label={t("planner.cookingLevelLabel")}
              max={10}
              min={1}
              onChange={(event) =>
                onCookingLevelChange(Number(event.currentTarget.value) || 1)
              }
              type="number"
              value={cookingLevel}
            />
          </label>
          <label className="batch-reserve-toggle">
            <input
              checked={includeReserve}
              onChange={(event) => onReserveChange(event.currentTarget.checked)}
              type="checkbox"
            />
            <span>{t("planner.includeReserve")}</span>
          </label>
        </div>
      </div>
      <dl className="batch-summary-metrics">
        {metrics.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {summary.missingStrengthRecipes ? (
        <p>{t("planner.missingStrengthData", { count: summary.missingStrengthRecipes })}</p>
      ) : null}
      {summary.missingSellPriceRecipes ? (
        <p>{t("planner.missingSellPriceData", { count: summary.missingSellPriceRecipes })}</p>
      ) : null}
    </section>
  );
}
