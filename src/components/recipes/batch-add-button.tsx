"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isBatchPortionLimitReached } from "@/lib/batch-cooking";
import { useRecipeStore } from "@/store/recipe-store";

export function BatchAddButton({ recipeId }: { recipeId: string }) {
  const t = useTranslations("recipesPage");
  const addBatchRecipe = useRecipeStore((state) => state.addBatchRecipe);
  const hasHydrated = useRecipeStore((state) => state.hasHydrated);
  const portions = useRecipeStore(
    (state) =>
      state.batchItems.find((item) => item.recipeId === recipeId)?.portions ?? 0,
  );
  const atPortionLimit = isBatchPortionLimitReached(portions);
  const [noticeVisible, setNoticeVisible] = useState(false);

  return (
    <>
      <button
        className="recipe-button"
        disabled={!hasHydrated || atPortionLimit}
        title={atPortionLimit ? t("planner.portionLimitReached") : undefined}
        onClick={() => {
          addBatchRecipe(recipeId);
          setNoticeVisible(true);
        }}
        type="button"
      >
        <Plus aria-hidden="true" size={15} />
        {t("planner.addToBatch")}
      </button>
      {noticeVisible ? (
        <div aria-live="polite" className="batch-add-toast" role="status">
          <span>{t("planner.addedToBatch")}</span>
          <Link href="/tools/batch-cooking">{t("planner.openBatchCooking")}</Link>
          <button
            aria-label={t("planner.dismissNotice")}
            className="recipe-icon-button"
            onClick={() => setNoticeVisible(false)}
            type="button"
          >
            <X aria-hidden="true" size={14} />
          </button>
        </div>
      ) : null}
    </>
  );
}
