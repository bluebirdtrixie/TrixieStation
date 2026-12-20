# Batch Cooking Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a localized, persistent Batch Cooking workspace for selecting recipes, planning portions, tracking shared stock, cooking step-by-step, and managing named plans.

**Architecture:** Extend the existing versioned Zustand recipe store so the full page, drawer, recipe pages, cooked status, and inventory share one source of truth. Keep calculations and import/share validation in pure helpers; compose the page from focused client components under the existing server route.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Zustand persist, next-intl, Fuse.js, Vitest, existing `IngredientChip` and recipe components.

**Spec:** `docs/superpowers/specs/2026-12-20-batch-cooking-design.md`

## Global Constraints

- Preserve the existing dark cards, thin borders, and blue accents.
- Put every visible string in `messages/en.json`, `messages/id.json`, and `messages/ja.json`.
- Keep recipes and items server-provided; read persisted state only after client mount and show a skeleton before hydration.
- Keep batch state and shared item stock in one versioned Zustand store; do not add a dependency.
- Cap planned recipe portions at 99 and named saved plans at 20.
- Keep stock out of shared URLs; shared URLs contain only recipe IDs and portions.
- When ingredient-category mappings are absent, use free-form allocation rather than inventing category membership.
- Missing-ingredient recipes remain planned, show a warning, and contribute no ingredients to totals.

## Review Focus

- Corrupt or unsupported persisted data must migrate safely without dropping existing v1 batch, inventory, and cooked IDs — test migration from a representative v1 state and malformed fields in Task 1.
- Zero, negative, fractional, and over-limit portions must not create invalid totals — test clamping/rejection in Task 1.
- Generic allocations must not exceed the required category quantity or hide the unallocated remainder — test both in Task 1 and Task 3.
- Unknown recipe IDs and malformed imported payloads must not mutate the active plan or stock — test import validation in Task 5.
- Compression or clipboard API failures must be surfaced as localized errors without success-shaped fallbacks — verify error paths in Task 5.

---

## File Structure

- Modify `src/store/recipe-store.ts` — versioned planner, cooking progress, inventory, saved plans, and plan actions.
- Add `src/lib/batch-cooking.ts` — pure totals, stock shortage, summary, recommendation, text/JSON import, and compressed share helpers.
- Modify `src/components/recipes/batch-planner.tsx` — compose the page and existing drawer from focused planner sections.
- Add `src/components/recipes/batch-recipe-selector.tsx` — fuzzy recipe search, quick filters, recommendations, and add actions.
- Add `src/components/recipes/batch-recipe-list.tsx` — planned rows, portion controls, cooking status, warnings, and accessible ordering.
- Add `src/components/recipes/batch-add-button.tsx` — detail-page add action, live status, and planner link.
- Add `src/components/recipes/batch-ingredients-panel.tsx` — ingredient totals, stock, shortages, and shopping-list copy.
- Add `src/components/recipes/generic-ingredient-picker.tsx` — category-to-item allocation and free-form fallback.
- Add `src/components/recipes/batch-summary.tsx` — sticky/mobile summary, cooking level, and reserve control.
- Add `src/components/recipes/batch-cooking-mode.tsx` — appliance-grouped order and one-step cooking mode.
- Add `src/components/recipes/batch-plan-controls.tsx` — saved plans and import/export/share/print actions.
- Modify `src/components/recipes/recipe-finder.tsx` — connect its add action and drawer status to the shared plan.
- Modify `src/app/[locale]/recipes/[slug]/page.tsx` — add the shared batch action to each recipe detail page.
- Modify `messages/en.json`, `messages/id.json`, and `messages/ja.json` — all new planner copy.
- Modify `src/app/globals.css` — responsive layout, focus states, sticky summary, undo/status states, and print rules.
- Add `tests/vitest/batch-cooking.test.ts` — calculation and import/share behavior tests.

## Task 1: Versioned State and Pure Calculations

**Files:**
- Modify: `src/store/recipe-store.ts`
- Create: `src/lib/batch-cooking.ts`
- Test: `tests/vitest/batch-cooking.test.ts`

**Interfaces:**
- Preserve `BatchRecipe` as `{ recipeId: string; portions: number }`.
- Add `SavedBatchPlan` with `id`, `name`, `items: BatchRecipe[]`, and
  `genericAllocations: Record<string, Record<string, number>>`.
- Store `cookedRecipeCounts: Record<string, number>`, `cookingLevel`,
  `includeReserve`, `genericAllocations`, `savedPlans`, and `activePlanId`;
  retain existing `cookedRecipeIds`, `batchItems`, and `inventory` compatibility.
- Export `calculateBatchIngredients(entries, includeReserve)`,
  `calculateBatchShortages(totals, inventory, allocations)`, and
  `summarizeBatch(entries, totals, shortages)` from `batch-cooking.ts`.
- `calculateBatchIngredients` omits recipes with no ingredients and applies
  reserve after aggregation, using `Math.ceil(qty * 1.1)`.
- `calculateBatchShortages` returns per-key required, stock, shortage, and
  satisfied values; generic allocations count against their item stock and
  leave an explicit category remainder when under-allocated.
- `summarizeBatch` returns total portions, known Strength/sell-price totals,
  missing-data counts, ingredient-type count, and shortage-type count.
- Add `filterBatchRecipes(recipes, filters)` for selected tiers, appliances,
  effects, cuisine, and complete ingredient data.
- Add `getBatchRecommendations(recipes, cookedRecipeIds)` returning the
  highest-Strength recipe, the recipe with the fewest known ingredient units,
  and the first never-cooked recipe when each result exists.

- [ ] **Step 1: Write failing tests** for empty entries, zero portions, recipes without ingredients, aggregated specific and generic ingredients, 10% reserve, shared stock shortages, partial generic allocations, summary missing-data counts, filter intersections, and recommendation ranking.
- [ ] **Step 2: Run `npx vitest run tests/vitest/batch-cooking.test.ts`** and confirm the new cases fail because the helpers do not exist.
- [ ] **Step 3: Implement the pure helpers** in `src/lib/batch-cooking.ts`, reusing `aggregateBatchIngredients` from `src/lib/recipe-domain.ts`.
- [ ] **Step 4: Add the store schema and actions** with migration from version 1, clamping portions to 1–99, preserving inventory, and converting existing cooked IDs to at least one cooked portion.
- [ ] **Step 5: Run `npx vitest run tests/vitest/batch-cooking.test.ts` and `npm run typecheck`**; all targeted tests and type checking must pass.

## Task 2: Recipe Selection and Planned Rows

**Files:**
- Modify: `src/components/recipes/batch-planner.tsx`
- Create: `src/components/recipes/batch-recipe-selector.tsx`
- Create: `src/components/recipes/batch-recipe-list.tsx`
- Create: `src/components/recipes/batch-add-button.tsx`
- Modify: `src/components/recipes/recipe-finder.tsx`
- Modify: `src/app/[locale]/recipes/[slug]/page.tsx`
- Modify: all three message files and `src/app/globals.css`

**Interfaces:**
- `BatchRecipeSelector` receives recipes, items, locale, cooking level, and an
  `onAdd(recipeId)` callback.
- `BatchRecipeList` receives planned entries and callbacks for portion changes,
  removal, duplication, cooking progress, and movement.
- `BatchAddButton` receives `recipeId`; it calls the shared store and announces
  the addition with a localized link to Batch Cooking.
- Recipe IDs stay unique in the list. The duplicate action adds one portion.
- `BatchPlanner` shows planned-row count and total portions and keeps its
  hydration skeleton until Zustand has rehydrated.

- [ ] **Step 1: Add focused helper tests** for filtering by tier/appliance/effect/cuisine, complete ingredients, and recommendation ranking (highest known Strength, fewest known ingredient units, and never cooked).
- [ ] **Step 2: Run the targeted Vitest file** and confirm the new tests fail.
- [ ] **Step 3: Implement the selector** using the existing recipe search helpers and only values present in the recipe data; show recommendations when the query is empty.
- [ ] **Step 4: Implement planned rows** with controlled integer portions (1–99), keyboard move-up/down, native drag ordering, warning states, and a 0–3 cooked counter that also updates the Recipes cooked filter.
- [ ] **Step 5: Connect recipe detail and Recipe Finder add actions** to the same store and render a localized live-region confirmation with a planner link.
- [ ] **Step 6: Run targeted Vitest, `npm run typecheck`, and `npm run lint`**; verify existing drawer behavior remains available.

## Task 3: Ingredient Totals and Shared Stock

**Files:**
- Create: `src/components/recipes/batch-ingredients-panel.tsx`
- Create: `src/components/recipes/generic-ingredient-picker.tsx`
- Modify: `src/components/recipes/batch-planner.tsx`
- Modify: all three message files and `src/app/globals.css`
- Test: `tests/vitest/batch-cooking.test.ts`

**Interfaces:**
- `BatchIngredientsPanel` receives calculated totals, inventory, allocations,
  items, and callbacks for stock and allocation changes.
- Store inventory keys use the existing `item:<id>` and
  `category:<category>` format, so Material Tracker can reuse the same map.
- Generic allocations are keyed by category and item ID, shared across all
  occurrences; candidate lists use item category data if present, otherwise
  show a free-form item allocation.
- Order ingredient groups as plants, seafood, animals, then other; within each
  group put shortages before satisfied stock.

- [ ] **Step 1: Add failing tests** for generic choices across multiple recipes, under-allocation, stock counted once, and fully satisfied items sorting below shortages.
- [ ] **Step 2: Run the targeted Vitest file** and confirm the cases fail.
- [ ] **Step 3: Implement the generic picker** with numeric allocation controls that cannot exceed required quantity and a free-form fallback.
- [ ] **Step 4: Implement the ingredient panel** using `IngredientChip`, shared stock `+`/`−` inputs, shortage and satisfied states, and copy-only-shortages.
- [ ] **Step 5: Run targeted Vitest, typecheck, and lint**; verify that stock remains independent from the active plan.

## Task 4: Summary, Cooking Order, and Cooking Mode

**Files:**
- Create: `src/components/recipes/batch-summary.tsx`
- Create: `src/components/recipes/batch-cooking-mode.tsx`
- Modify: `src/components/recipes/batch-planner.tsx`
- Modify: all three message files and `src/app/globals.css`
- Test: `tests/vitest/batch-cooking.test.ts`

**Interfaces:**
- `BatchSummary` receives the pure summary result, cooking level, reserve
  setting, and update callbacks.
- `BatchCookingMode` receives entries, locale, and a completion callback; it
  groups appliances in Cooking Pot, Oven, Blender order and presents one
  localized `howToMake` step at a time.

- [ ] **Step 1: Add failing summary tests** for mixed known/missing Strength and sell price, zero entries, and recipes above the selected cooking level.
- [ ] **Step 2: Run the targeted Vitest file** and confirm the cases fail.
- [ ] **Step 3: Implement summary/settings UI** with persisted cooking level 1–10, reserve toggle, five summary metrics, and a mobile sticky layout.
- [ ] **Step 4: Implement appliance-grouped cooking order** and a keyboard-operable one-step mode using the existing localized instruction fallback.
- [ ] **Step 5: Run targeted Vitest, typecheck, and lint**; verify all visible text is translated in en/id/ja.

## Task 5: Saved Plans, Sharing, Import, and Export

**Files:**
- Create: `src/components/recipes/batch-plan-controls.tsx`
- Modify: `src/components/recipes/batch-planner.tsx`
- Modify: `src/store/recipe-store.ts`
- Modify: `src/lib/batch-cooking.ts`
- Modify: all three message files and `src/app/globals.css`
- Test: `tests/vitest/batch-cooking.test.ts`

**Interfaces:**
- Store actions save, load, duplicate, and remove up to 20 named plans; edits to
  the active named plan auto-save, while the initial draft remains unnamed.
- `encodeSharedPlan(items)` and `decodeSharedPlan(value, validRecipeIds)` are
  asynchronous and use browser compression; shared payloads contain only IDs
  and portions.
- `parseBatchTextImport(text, recipes, locale)` accepts exact localized recipe
  names from the copy format. `parseBatchJsonImport(value, validRecipeIds)`
  validates a versioned backup and returns plan, allocation, and inventory.

- [ ] **Step 1: Add failing tests** for 20-plan limit, duplicate IDs, invalid/unknown recipe IDs, invalid portions, text import with localized names, malformed JSON, compressed round-trip, and share payloads excluding stock.
- [ ] **Step 2: Run the targeted Vitest file** and confirm the new parser/serialization cases fail.
- [ ] **Step 3: Implement plan actions and validation**; reject invalid imports without changing active state.
- [ ] **Step 4: Implement plan controls** with confirmation before destructive replacement, an 8-second undo for clear/remove, share-import confirmation, JSON restore confirmation, CSV shopping list, print, and localized copy.
- [ ] **Step 5: Add localized errors** for unavailable compression/clipboard APIs and invalid files; do not silently fall back.
- [ ] **Step 6: Run all tests, `npm run typecheck`, and `npm run lint`**; verify English, Indonesian, and Japanese routes, persisted v1 migration, mobile layout, and print output.
