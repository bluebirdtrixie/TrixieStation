"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { ApplianceBadge } from "@/components/recipes/recipe-components";
import { getRecipeInstructions, getRecipeName } from "@/lib/recipe-format";
import type { RecipeBatchEntry } from "@/lib/recipe-domain";
import type { Locale, RecipeAppliance } from "@/types/catalog";

const applianceOrder: (RecipeAppliance | null)[] = [
  "cooking-pot",
  "oven",
  "blender",
  null,
];

const applianceTranslationKeys: Record<
  RecipeAppliance,
  "values.appliances.cookingPot" | "values.appliances.blender" | "values.appliances.oven"
> = {
  "cooking-pot": "values.appliances.cookingPot",
  blender: "values.appliances.blender",
  oven: "values.appliances.oven",
};

export function BatchCookingMode({
  entries,
  locale,
  onComplete,
}: {
  entries: RecipeBatchEntry[];
  locale: Locale;
  onComplete: () => void;
}) {
  const t = useTranslations("recipesPage");
  const [open, setOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  const orderedEntries = applianceOrder.flatMap((appliance) =>
    entries.filter(({ recipe }) => recipe.appliance === appliance),
  );
  const steps = useMemo(
    () =>
      orderedEntries.flatMap(({ recipe, portions }) => {
        const instructions = getRecipeInstructions(recipe, locale);
        const instructionsToShow = instructions.length ? instructions : [t("planner.noSteps")];
        return instructionsToShow.map((instruction, index) => ({
          recipe,
          portions,
          instruction,
          stepInRecipe: index + 1,
          totalRecipeSteps: instructionsToShow.length,
        }));
      }),
    [orderedEntries, locale, t],
  );
  const currentStep = steps[stepIndex];

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <section aria-labelledby="batch-cooking-order-title" className="batch-cooking-order">
        <div className="batch-section-heading">
          <h3 id="batch-cooking-order-title">{t("planner.cookingOrder")}</h3>
          <button className="recipe-button" onClick={() => setOpen(true)} type="button">
            {t("planner.startCooking")}
          </button>
        </div>
        <div className="batch-cooking-order-groups">
          {applianceOrder.map((appliance) => {
            const groupEntries = orderedEntries.filter(
              ({ recipe }) => recipe.appliance === appliance,
            );
            if (!groupEntries.length) return null;
            const title = appliance
              ? t("planner.applianceGroup", { appliance: t(applianceTranslationKeys[appliance]) })
              : t("planner.applianceNotListed");

            return (
              <section className="batch-appliance-group" key={appliance ?? "unassigned"}>
                <h4>{title}</h4>
                {groupEntries.map(({ recipe, portions }) => (
                  <div className="batch-cooking-order-recipe" key={recipe.id}>
                    <div>
                      <strong>{getRecipeName(recipe, locale)}</strong>
                      <span>×{portions}</span>
                      <ApplianceBadge appliance={recipe.appliance} />
                    </div>
                    {getRecipeInstructions(recipe, locale).length ? (
                      <ol>
                        {getRecipeInstructions(recipe, locale).slice(0, 2).map((instruction, index) => (
                          <li key={`${recipe.id}-${index}`}>{instruction}</li>
                        ))}
                      </ol>
                    ) : (
                      <p>{t("planner.noSteps")}</p>
                    )}
                  </div>
                ))}
              </section>
            );
          })}
        </div>
      </section>
      {open && currentStep ? (
        <div
          className="batch-cooking-mode-backdrop"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setOpen(false);
          }}
        >
          <section
            aria-labelledby="batch-cooking-mode-title"
            aria-modal="true"
            className="batch-cooking-mode-dialog"
            role="dialog"
          >
            <header>
              <div>
                <p>{t("planner.stepProgress", { current: stepIndex + 1, total: steps.length })}</p>
                <h2 id="batch-cooking-mode-title">{getRecipeName(currentStep.recipe, locale)}</h2>
                <span>{t("planner.recipePortions", { count: currentStep.portions })}</span>
                <span>
                  {t("planner.recipeStepProgress", {
                    current: currentStep.stepInRecipe,
                    total: currentStep.totalRecipeSteps,
                  })}
                </span>
              </div>
              <button
                aria-label={t("planner.closeCookingMode")}
                className="recipe-icon-button"
                onClick={() => setOpen(false)}
                ref={closeRef}
                type="button"
              >
                <X aria-hidden="true" size={17} />
              </button>
            </header>
            <p aria-live="polite" className="batch-cooking-mode-instruction">
              {currentStep.instruction}
            </p>
            <div className="batch-cooking-mode-actions">
              <button
                className="recipe-button"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((current) => Math.max(0, current - 1))}
                type="button"
              >
                {t("planner.previousStep")}
              </button>
              {stepIndex < steps.length - 1 ? (
                <button
                  className="recipe-button recipe-button-primary"
                  onClick={() => setStepIndex((current) => current + 1)}
                  type="button"
                >
                  {t("planner.nextStep")}
                </button>
              ) : (
                <button
                  className="recipe-button recipe-button-primary"
                  onClick={() => {
                    onComplete();
                    setOpen(false);
                    setStepIndex(0);
                  }}
                  type="button"
                >
                  {t("planner.finishCooking")}
                </button>
              )}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
