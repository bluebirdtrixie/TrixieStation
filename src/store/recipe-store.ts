"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface BatchRecipe {
  recipeId: string;
  portions: number;
}

export type GenericAllocations = Record<string, Record<string, number>>;

export interface SavedBatchPlan {
  id: string;
  name: string;
  items: BatchRecipe[];
  genericAllocations: GenericAllocations;
}

interface PersistedRecipeState {
  cookedRecipeIds: string[];
  cookedRecipeCounts: Record<string, number>;
  batchItems: BatchRecipe[];
  inventory: Record<string, number>;
  genericAllocations: GenericAllocations;
  cookingLevel: number;
  includeReserve: boolean;
  savedPlans: SavedBatchPlan[];
  activePlanId: string | null;
}

interface RecipeStore extends PersistedRecipeState {
  hasHydrated: boolean;
  toggleCooked: (recipeId: string) => void;
  recordCookedPortion: (recipeId: string) => void;
  addBatchRecipe: (recipeId: string) => void;
  duplicateBatchRecipe: (recipeId: string) => void;
  setPortions: (recipeId: string, portions: number) => void;
  moveBatchRecipe: (recipeId: string, direction: -1 | 1) => void;
  removeBatchRecipe: (recipeId: string) => void;
  clearBatch: () => void;
  replaceBatch: (items: BatchRecipe[], allocations?: GenericAllocations) => void;
  setInventory: (key: string, quantity: number) => void;
  setGenericAllocation: (category: string, itemId: string, quantity: number) => void;
  setCookingLevel: (level: number) => void;
  setIncludeReserve: (includeReserve: boolean) => void;
  setHasHydrated: (value: boolean) => void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function sanitizeBatchItems(value: unknown): BatchRecipe[] {
  if (!Array.isArray(value)) return [];
  const items = new Map<string, number>();
  for (const item of value) {
    if (
      !isRecord(item) ||
      typeof item.recipeId !== "string" ||
      !item.recipeId.trim() ||
      typeof item.portions !== "number" ||
      !Number.isFinite(item.portions)
    ) {
      continue;
    }
    const portions = Math.floor(item.portions);
    if (portions <= 0) continue;
    items.set(
      item.recipeId,
      Math.min(99, (items.get(item.recipeId) ?? 0) + portions),
    );
  }
  return [...items].map(([recipeId, portions]) => ({ recipeId, portions }));
}

function sanitizeInventory(value: unknown): Record<string, number> {
  const inventory: Record<string, number> = {};
  if (!isRecord(value)) return inventory;
  for (const [key, quantity] of Object.entries(value)) {
    if (
      key.length > 0 &&
      typeof quantity === "number" &&
      Number.isFinite(quantity) &&
      quantity >= 0
    ) {
      inventory[key] = Math.floor(quantity);
    }
  }
  return inventory;
}

function sanitizeAllocations(value: unknown): GenericAllocations {
  if (!isRecord(value)) return {};
  const allocations: GenericAllocations = {};
  for (const [category, items] of Object.entries(value)) {
    if (!category || !isRecord(items)) continue;
    const validItems: Record<string, number> = {};
    for (const [itemId, quantity] of Object.entries(items)) {
      if (
        itemId &&
        typeof quantity === "number" &&
        Number.isFinite(quantity) &&
        Number.isInteger(quantity) &&
        quantity > 0
      ) {
        validItems[itemId] = quantity;
      }
    }
    if (Object.keys(validItems).length) allocations[category] = validItems;
  }
  return allocations;
}

function sanitizeSavedPlans(value: unknown): SavedBatchPlan[] {
  if (!Array.isArray(value)) return [];
  const plans = new Map<string, SavedBatchPlan>();
  for (const plan of value) {
    if (
      !isRecord(plan) ||
      typeof plan.id !== "string" ||
      !plan.id.trim() ||
      typeof plan.name !== "string" ||
      !plan.name.trim() ||
      plans.has(plan.id)
    ) {
      continue;
    }
    plans.set(plan.id, {
      id: plan.id,
      name: plan.name.trim(),
      items: sanitizeBatchItems(plan.items),
      genericAllocations: sanitizeAllocations(plan.genericAllocations),
    });
    if (plans.size === 20) break;
  }
  return [...plans.values()];
}

export function migrateRecipeState(value: unknown): PersistedRecipeState {
  const data = isRecord(value) ? value : {};
  const cookedRecipeIds = Array.isArray(data.cookedRecipeIds)
    ? [...new Set(data.cookedRecipeIds.filter((id): id is string => typeof id === "string"))]
    : [];
  const cookedRecipeCounts: Record<string, number> = {};
  if (isRecord(data.cookedRecipeCounts)) {
    for (const [recipeId, count] of Object.entries(data.cookedRecipeCounts)) {
      if (
        recipeId &&
        typeof count === "number" &&
        Number.isFinite(count) &&
        Number.isInteger(count) &&
        count > 0
      ) {
        cookedRecipeCounts[recipeId] = Math.min(3, count);
      }
    }
  }
  for (const recipeId of cookedRecipeIds) {
    if (recipeId && cookedRecipeCounts[recipeId] === undefined) {
      cookedRecipeCounts[recipeId] = 1;
    }
  }
  const migratedCookedRecipeIds = [
    ...new Set([
      ...cookedRecipeIds,
      ...Object.keys(cookedRecipeCounts),
    ]),
  ];
  const savedPlans = sanitizeSavedPlans(data.savedPlans);
  const cookingLevel =
    typeof data.cookingLevel === "number" && Number.isFinite(data.cookingLevel)
      ? Math.min(10, Math.max(1, Math.floor(data.cookingLevel)))
      : 1;
  return {
    cookedRecipeIds: migratedCookedRecipeIds,
    cookedRecipeCounts,
    batchItems: sanitizeBatchItems(data.batchItems),
    inventory: sanitizeInventory(data.inventory),
    genericAllocations: sanitizeAllocations(data.genericAllocations),
    cookingLevel,
    includeReserve: typeof data.includeReserve === "boolean" ? data.includeReserve : false,
    savedPlans,
    activePlanId:
      typeof data.activePlanId === "string" &&
      savedPlans.some(({ id }) => id === data.activePlanId)
        ? data.activePlanId
        : null,
  };
}

function getPlanUpdates(
  state: RecipeStore,
  batchItems: BatchRecipe[],
  genericAllocations: GenericAllocations,
): Partial<PersistedRecipeState> {
  const savedPlans = state.activePlanId
    ? state.savedPlans.map((plan) =>
        plan.id === state.activePlanId
          ? { ...plan, items: batchItems, genericAllocations }
          : plan,
      )
    : state.savedPlans;
  return { batchItems, genericAllocations, savedPlans };
}

export const useRecipeStore = create<RecipeStore>()(
  persist(
    (set) => ({
      cookedRecipeIds: [],
      cookedRecipeCounts: {},
      batchItems: [],
      inventory: {},
      genericAllocations: {},
      cookingLevel: 1,
      includeReserve: false,
      savedPlans: [],
      activePlanId: null,
      hasHydrated: false,
      toggleCooked: (recipeId) =>
        set((state) => {
          if (state.cookedRecipeIds.includes(recipeId)) {
            const cookedRecipeCounts = { ...state.cookedRecipeCounts };
            delete cookedRecipeCounts[recipeId];
            return {
              cookedRecipeIds: state.cookedRecipeIds.filter((id) => id !== recipeId),
              cookedRecipeCounts,
            };
          }
          return {
            cookedRecipeIds: [...state.cookedRecipeIds, recipeId],
            cookedRecipeCounts: {
              ...state.cookedRecipeCounts,
              [recipeId]: Math.max(1, state.cookedRecipeCounts[recipeId] ?? 0),
            },
          };
        }),
      recordCookedPortion: (recipeId) =>
        set((state) => {
          const count = state.cookedRecipeCounts[recipeId] ?? 0;
          if (count >= 3) return {};
          return {
            cookedRecipeCounts: { ...state.cookedRecipeCounts, [recipeId]: count + 1 },
            cookedRecipeIds: state.cookedRecipeIds.includes(recipeId)
              ? state.cookedRecipeIds
              : [...state.cookedRecipeIds, recipeId],
          };
        }),
      addBatchRecipe: (recipeId) =>
        set((state) => {
          const item = state.batchItems.find((entry) => entry.recipeId === recipeId);
          if (item?.portions === 99) return {};
          const batchItems = item
            ? state.batchItems.map((entry) =>
                entry.recipeId === recipeId
                  ? { ...entry, portions: Math.min(99, entry.portions + 1) }
                  : entry,
              )
            : [...state.batchItems, { recipeId, portions: 1 }];
          return getPlanUpdates(state, batchItems, state.genericAllocations);
        }),
      duplicateBatchRecipe: (recipeId) =>
        set((state) => {
          const item = state.batchItems.find((entry) => entry.recipeId === recipeId);
          if (!item || item.portions >= 99) return {};
          const batchItems = state.batchItems.map((entry) =>
            entry.recipeId === recipeId ? { ...entry, portions: entry.portions + 1 } : entry,
          );
          return getPlanUpdates(state, batchItems, state.genericAllocations);
        }),
      setPortions: (recipeId, portions) =>
        set((state) => {
          if (!Number.isFinite(portions)) return {};
          const batchItems =
            portions <= 0
              ? state.batchItems.filter((item) => item.recipeId !== recipeId)
              : state.batchItems.map((item) =>
                  item.recipeId === recipeId
                    ? { ...item, portions: Math.min(99, Math.max(1, Math.floor(portions))) }
                    : item,
                );
          return getPlanUpdates(state, batchItems, state.genericAllocations);
        }),
      moveBatchRecipe: (recipeId, direction) =>
        set((state) => {
          const batchItems = [...state.batchItems];
          const index = batchItems.findIndex((item) => item.recipeId === recipeId);
          const targetIndex = index + direction;
          if (index < 0 || targetIndex < 0 || targetIndex >= batchItems.length) return {};
          [batchItems[index], batchItems[targetIndex]] = [
            batchItems[targetIndex],
            batchItems[index],
          ];
          return getPlanUpdates(state, batchItems, state.genericAllocations);
        }),
      removeBatchRecipe: (recipeId) =>
        set((state) =>
          getPlanUpdates(
            state,
            state.batchItems.filter((item) => item.recipeId !== recipeId),
            state.genericAllocations,
          ),
        ),
      clearBatch: () => set((state) => getPlanUpdates(state, [], {})),
      replaceBatch: (items, allocations = {}) =>
        set((state) => getPlanUpdates(state, sanitizeBatchItems(items), sanitizeAllocations(allocations))),
      setInventory: (key, quantity) =>
        set((state) => {
          if (!Number.isFinite(quantity)) return {};
          const inventory = { ...state.inventory };
          if (quantity <= 0) delete inventory[key];
          else inventory[key] = Math.floor(quantity);
          return { inventory };
        }),
      setGenericAllocation: (category, itemId, quantity) =>
        set((state) => {
          const categoryKey = category.startsWith("category:")
            ? category
            : `category:${category}`;
          const genericAllocations = { ...state.genericAllocations };
          const categoryAllocations = { ...(genericAllocations[categoryKey] ?? {}) };
          if (!Number.isFinite(quantity) || quantity <= 0) delete categoryAllocations[itemId];
          else categoryAllocations[itemId] = Math.floor(quantity);
          if (Object.keys(categoryAllocations).length) {
            genericAllocations[categoryKey] = categoryAllocations;
          } else {
            delete genericAllocations[categoryKey];
          }
          return getPlanUpdates(state, state.batchItems, genericAllocations);
        }),
      setCookingLevel: (level) =>
        set({
          cookingLevel: Number.isFinite(level)
            ? Math.min(10, Math.max(1, Math.floor(level)))
            : 1,
        }),
      setIncludeReserve: (includeReserve) => set({ includeReserve }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: "trixiestation-recipes-v1",
      version: 2,
      skipHydration: true,
      storage:
        typeof window === "undefined"
          ? undefined
          : createJSONStorage(() => window.localStorage),
      partialize: ({
        cookedRecipeIds,
        cookedRecipeCounts,
        batchItems,
        inventory,
        genericAllocations,
        cookingLevel,
        includeReserve,
        savedPlans,
        activePlanId,
      }) => ({
        cookedRecipeIds,
        cookedRecipeCounts,
        batchItems,
        inventory,
        genericAllocations,
        cookingLevel,
        includeReserve,
        savedPlans,
        activePlanId,
      }),
      migrate: migrateRecipeState,
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
