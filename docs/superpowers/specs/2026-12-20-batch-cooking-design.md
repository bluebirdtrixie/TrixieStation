# Batch Cooking Planner Design

## Intent

Make Batch Cooking a useful local-first planning and cooking workspace for
Petit Planet recipes. Players should be able to find recipes, plan portions,
check shared ingredient stock, and follow cooking steps without leaving the
site.

## Goals

- Expand the existing Batch Cooking page and drawer without changing the
  site's dark-card, fine-border, blue-accent visual language.
- Keep all interactive state in the existing versioned Zustand store so
  planned recipes, cooked status, and inventory remain consistent across the
  recipe list, recipe details, and planner.
- Provide recipe search, quick filters and recommendations; editable,
  reorderable recipe rows; ingredient totals and shortages; cooking summaries
  and step mode; named plans; and safe import/export/share actions.
- Localize every visible string in English, Indonesian, and Japanese.
- Keep calculations pure and test data edge cases with Vitest.
- Keep the stock map reusable by a future Material Tracker; do not build that
  separate feature as part of this task.

## Non-goals

- No account, server persistence, or remote sharing service.
- No redesign of unrelated recipe pages or the global design system.
- No new ingredient-category dataset. When item/category relationships are
  unavailable, generic ingredient allocation uses the requested free-form
  fallback.
- No changes to the separate Materials catalog or its current data file.

## Constraints and current state

- `/[locale]/tools/batch-cooking` is already a server route that supplies
  recipes and items to a client planner.
- The current planner supports a basic batch list, ingredient aggregation,
  stock quantities, copy/export, and clear.
- `src/store/recipe-store.ts` is already a persisted Zustand store for batch
  entries, stock, and cooked recipe IDs. Its current state is schema version 1.
- Recipe details currently expose link sharing only. Recipe Finder already
  adds ready recipes to the global batch and opens the planner drawer.
- `data/ingredients.json` is absent, and the available item records have no
  ingredient-category mapping. Generic category choices must therefore fall
  back to free-form input until such data exists.
- No new dependency is required. Native drag interaction will have accessible
  move-up/move-down alternatives.

## Approaches

1. **Extend the existing recipe store (chosen).** Add the requested planner
   settings and saved-plan state to the current persisted Zustand store, with
   a versioned migration that preserves existing batch, stock, and cooked
   status. This keeps the drawer and full page on one source of truth and lets
   a future Material Tracker read the same stock map.
2. **Create a separate Batch Cooking store.** This isolates new code, but
   duplicates or synchronizes batch, cooked status, and stock already owned by
   the current store. That risks inconsistent state between the recipe pages
   and planner.
3. **Move planner state to a server.** This enables cross-device plans but
   adds accounts/network behavior that the requested localStorage workflow
   does not need.

The existing store is the smallest approach that satisfies the explicit
single-global-store and shared-stock requirements.

## Experience and behavior

The page begins with a compact batch summary and recipe search/recommendation
controls. Planned recipe rows follow, with portion steppers, cooking status,
warnings, and accessible reorder controls. Ingredient totals and stock
shortages remain grouped below the plan; cooking order groups localized
instructions by appliance.

```text
┌ Batch summary + cooking level + reserve toggle ┐
├ Recipe search / quick filters ── Planned recipes ┤
│ Recommendations                  portions, order │
├ Ingredient totals + shared stock + shopping list ┤
├ Cooking order / start one-step cooking mode     ┤
└ Saved plans / copy / share / import / exports   ┘
```

On narrow screens the content becomes one column and the compact batch summary
sticks to the bottom. Existing colors, typography, and card treatments remain
the visual foundation.

Planning rules:

- Batch rows are keyed by recipe ID; portions are integers from 1 to 99.
- The row's duplicate action adds one portion to that recipe, preserving the
  unique recipe-ID row model.
- The initial working batch may be unnamed. Editing a named plan auto-saves
  into that plan; "Save as" and duplicate create a new named plan. Switching
  plans replaces the active working batch after confirmation if it has changes
  that have not yet been saved as a named plan.
- Recipes without ingredient data stay visible, produce a warning, and do not
  affect ingredient totals.
- The optional 10% reserve is applied to aggregated ingredient totals, then
  rounded up to whole units.
- Cooked progress is global per recipe, independent of the current plan, and
  capped at three recorded portions. Removing a recipe or changing portions
  does not erase cooking history; any positive progress marks it cooked in the
  existing Recipes status/filter.
- Cooking readiness is shown on each recipe row by comparing its unlock level
  with the user's level; the summary does not introduce another level metric.
- The low-cost quick recommendation uses the fewest known ingredient units;
  ingredient purchase prices are not present in the current data, so the UI
  must not label this estimate as a currency cost.
- Generic allocations are shared by category across all recipe occurrences
  and stored on the plan. A key such as `category:fruit` identifies an
  allocation, whose item quantities cannot exceed the category requirement.
- Saved plans contain recipe IDs, portions, and generic allocations. Inventory
  is global and excluded from share links.
- Shared URLs carry only the plan. Opening one asks before importing it.
- Accepting a shared link or plain-text import replaces the active plan and
  preserves global stock. Importing an exported JSON backup replaces the active
  plan and stock after an explicit confirmation; it restores generic
  allocations too. Imports never merge silently.
- Clear/remove operations require confirmation and offer an 8-second undo.
- Text imports match exact localized recipe names; JSON imports validate IDs
  and portion limits before changing state.
- Summary values add the known per-recipe Strength or sell-price values and
  show how many planned recipe types have missing data. If none are known, the
  value is shown as an em dash.

## Intended file plan

### Stage 1 — persisted state, pure calculations, and tests

- Change `src/store/recipe-store.ts` for versioned planner state and migration.
- Add `src/lib/batch-cooking.ts` for pure totals, shortages, generic
  allocations, summaries, and plan serialization/validation helpers.
- Add `tests/vitest/batch-cooking.test.ts` for empty data, zero portions,
  missing ingredients, stock, reserve, and generic allocation.

### Stage 2 — recipe selection and planned rows

- Expand `src/components/recipes/batch-planner.tsx` as the page/drawer
  orchestrator.
- Add `src/components/recipes/batch-recipe-selector.tsx` for fuzzy search,
  filters, recommendations, and adding recipes.
- Add `src/components/recipes/batch-recipe-list.tsx` for portions, warnings,
  cooked progress, duplication, deletion, and accessible ordering.
- Add `src/components/recipes/batch-add-button.tsx` for recipe-detail adds and
  the localized confirmation/link back to the planner.
- Update `src/app/[locale]/recipes/[slug]/page.tsx` and
  `src/components/recipes/recipe-finder.tsx` to connect add actions to the
  shared store.

### Stage 3 — ingredient totals and shared stock

- Add `src/components/recipes/batch-ingredients-panel.tsx` for specific and
  generic ingredient totals, shared stock, shortage states, and shopping-list
  copy.
- Add `src/components/recipes/generic-ingredient-picker.tsx` for category
  allocation, using free-form input when there is no category mapping.

### Stage 4 — summary, cooking order, and cooking mode

- Add `src/components/recipes/batch-summary.tsx` for totals, cooking level,
  reserve, and compact mobile summary.
- Add `src/components/recipes/batch-cooking-mode.tsx` for appliance groups,
  localized instructions, and one-step-at-a-time cooking.
- Update the planner orchestrator and styles to compose these sections.

### Stage 5 — saved plans, sharing, and import/export

- Add `src/components/recipes/batch-plan-controls.tsx` for up to 20 named
  plans, switching, duplication/deletion, share/import, JSON/CSV export, and
  print actions.
- Update `src/lib/batch-cooking.ts` tests for share-link and import/export
  validation.

### Shared UI files

- Update `messages/en.json`, `messages/id.json`, and `messages/ja.json` for
  every new visible string.
- Update `src/app/globals.css` for the responsive planner, accessible controls,
  undo/status messages, and print styles.

## Verification

- Run the focused Vitest file after each domain stage.
- Run all existing Vitest tests, `npm run typecheck`, and `npm run lint` after
  integration.
- Verify the English, Indonesian, and Japanese planner routes; check desktop
  and mobile layouts, keyboard operation, localStorage hydration, migration
  from existing version-1 state, and import/share safety.
