"use client";

import { useEffect } from "react";
import { useRecipeStore } from "@/store/recipe-store";

export function RecipeStateHydrator() {
  useEffect(() => {
    void useRecipeStore.persist.rehydrate();
  }, []);

  return null;
}
