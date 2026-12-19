"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface BatchRecipe {
  recipeId: string;
  portions: number;
}

interface PersistedRecipeState {
  cookedRecipeIds: string[];
  batchItems: BatchRecipe[];
  inventory: Record<string, number>;
}

interface RecipeStore extends PersistedRecipeState {
  hasHydrated: boolean;
  toggleCooked: (recipeId: string) => void;
  addBatchRecipe: (recipeId: string) => void;
  setPortions: (recipeId: string, portions: number) => void;
  removeBatchRecipe: (recipeId: string) => void;
  clearBatch: () => void;
  setInventory: (key: string, quantity: number) => void;
  setHasHydrated: (value: boolean) => void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function migrateState(value: unknown): PersistedRecipeState {
  if (!isRecord(value)) {
    return { cookedRecipeIds: [], batchItems: [], inventory: {} };
  }

  const cookedRecipeIds =
    Array.isArray(value.cookedRecipeIds) &&
    value.cookedRecipeIds.every((id) => typeof id === "string")
      ? value.cookedRecipeIds
      : [];
  const batchItems =
    Array.isArray(value.batchItems) &&
    value.batchItems.every(
      (item) =>
        isRecord(item) &&
        typeof item.recipeId === "string" &&
        typeof item.portions === "number" &&
        Number.isInteger(item.portions) &&
        item.portions > 0,
    )
      ? value.batchItems
      : [];
  const inventory: Record<string, number> = {};
  if (isRecord(value.inventory)) {
    for (const [key, quantity] of Object.entries(value.inventory)) {
      if (
        key.length > 0 &&
        typeof quantity === "number" &&
        Number.isInteger(quantity) &&
        quantity >= 0
      ) {
        inventory[key] = quantity;
      }
    }
  }

  return { cookedRecipeIds, batchItems, inventory };
}

export const useRecipeStore = create<RecipeStore>()(
  persist(
    (set) => ({
      cookedRecipeIds: [],
      batchItems: [],
      inventory: {},
      hasHydrated: false,
      toggleCooked: (recipeId) =>
        set((state) => ({
          cookedRecipeIds: state.cookedRecipeIds.includes(recipeId)
            ? state.cookedRecipeIds.filter((id) => id !== recipeId)
            : [...state.cookedRecipeIds, recipeId],
        })),
      addBatchRecipe: (recipeId) =>
        set((state) => {
          const item = state.batchItems.find((entry) => entry.recipeId === recipeId);
          return {
            batchItems: item
              ? state.batchItems.map((entry) =>
                  entry.recipeId === recipeId
                    ? { ...entry, portions: entry.portions + 1 }
                    : entry,
                )
              : [...state.batchItems, { recipeId, portions: 1 }],
          };
        }),
      setPortions: (recipeId, portions) =>
        set((state) => {
          if (!Number.isFinite(portions)) return {};
          return {
            batchItems:
              portions <= 0
                ? state.batchItems.filter((item) => item.recipeId !== recipeId)
                : state.batchItems.map((item) =>
                    item.recipeId === recipeId
                      ? { ...item, portions: Math.max(1, Math.floor(portions)) }
                      : item,
                  ),
          };
        }),
      removeBatchRecipe: (recipeId) =>
        set((state) => ({
          batchItems: state.batchItems.filter((item) => item.recipeId !== recipeId),
        })),
      clearBatch: () => set({ batchItems: [] }),
      setInventory: (key, quantity) =>
        set((state) => {
          const inventory = { ...state.inventory };
          if (quantity <= 0) delete inventory[key];
          else inventory[key] = Math.floor(quantity);
          return { inventory };
        }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: "trixiestation-recipes-v1",
      version: 1,
      skipHydration: true,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ cookedRecipeIds, batchItems, inventory }) => ({
        cookedRecipeIds,
        batchItems,
        inventory,
      }),
      migrate: migrateState,
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
