"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { formatDateKey } from "./date";
import { DEFAULT_STORE, ensureDay, loadStore, saveStore } from "./storage";
import { FoodItem, MealType, Recipe, SavedFood, Settings, Store, WeightEntry } from "./types";

const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Math.random().toString(36).slice(2, 10)}`;
};

export const useStore = () => {
  const [store, setStore] = useState<Store>(DEFAULT_STORE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadStore();
    setStore(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveStore(store);
    }
  }, [store, hydrated]);

  const updateStore = useCallback((updater: (current: Store) => Store) => {
    setStore((current) => updater({ ...current }));
  }, []);

  const ensureToday = useCallback(
    (current: Store) => ensureDay(current, formatDateKey(new Date())),
    []
  );

  const actions = useMemo(
    () => ({
      setSettings: (next: Settings) =>
        updateStore((current) => ({ ...current, settings: next })),
      addMealItem: (meal: MealType, item: Omit<FoodItem, "id">, dateKey?: string) =>
        updateStore((current) => {
          const key = dateKey ?? formatDateKey(new Date());
          ensureDay(current, key);
          const created: FoodItem = { id: createId(), ...item };
          current.days[key].meals[meal] = [
            created,
            ...(current.days[key].meals[meal] ?? []),
          ];
          return { ...current };
        }),
      removeMealItem: (meal: MealType, itemId: string, dateKey?: string) =>
        updateStore((current) => {
          const key = dateKey ?? formatDateKey(new Date());
          ensureDay(current, key);
          current.days[key].meals[meal] = current.days[key].meals[meal].filter(
            (item) => item.id !== itemId
          );
          return { ...current };
        }),
      addWeight: (entry: WeightEntry) =>
        updateStore((current) => ({
          ...current,
          weights: [entry, ...current.weights.filter((item) => item.date !== entry.date)],
        })),
      addRecipe: (recipe: Omit<Recipe, "id">) =>
        updateStore((current) => ({
          ...current,
          recipes: [{ id: createId(), ...recipe }, ...current.recipes],
        })),
      removeRecipe: (id: string) =>
        updateStore((current) => ({
          ...current,
          recipes: current.recipes.filter((recipe) => recipe.id !== id),
        })),
      addSavedFood: (food: SavedFood) =>
        updateStore((current) => ({
          ...current,
          foods: [food, ...current.foods.filter((item) => item.barcode !== food.barcode)],
        })),
      clearAll: () => setStore(DEFAULT_STORE),
      importData: (next: Store) => setStore(next),
      hydrateDay: () =>
        updateStore((current) => ({ ...ensureToday(current) })),
    }),
    [ensureToday, updateStore]
  );

  return { store, setStore, actions, hydrated };
};
