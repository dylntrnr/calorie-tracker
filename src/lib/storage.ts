import { MealType, Store } from "./types";
import { formatDateKey } from "./date";

export const STORAGE_KEY = "calorie-tracker";

export const DEFAULT_STORE: Store = {
  settings: {
    calorieGoal: 2000,
    proteinGoal: 150,
    carbGoal: 200,
    fatGoal: 65,
    weightUnit: "lbs",
  },
  days: {},
  weights: [],
  recipes: [],
  foods: [],
};

const emptyMeals = (): Record<MealType, []> => ({
  breakfast: [],
  lunch: [],
  dinner: [],
  snacks: [],
});

export const ensureDay = (store: Store, dateKey: string) => {
  if (!store.days[dateKey]) {
    store.days[dateKey] = { meals: emptyMeals() };
  } else {
    store.days[dateKey].meals = {
      ...emptyMeals(),
      ...store.days[dateKey].meals,
    };
  }
  return store;
};

export const loadStore = (): Store => {
  if (typeof window === "undefined") {
    return DEFAULT_STORE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STORE;
    }
    const parsed = JSON.parse(raw) as Store;
    return {
      ...DEFAULT_STORE,
      ...parsed,
      settings: { ...DEFAULT_STORE.settings, ...parsed.settings },
      days: parsed.days ?? {},
      weights: parsed.weights ?? [],
      recipes: parsed.recipes ?? [],
      foods: parsed.foods ?? [],
    };
  } catch {
    return DEFAULT_STORE;
  }
};

export const saveStore = (store: Store) => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
};

export const getTodayStore = (store: Store) => {
  const key = formatDateKey(new Date());
  return ensureDay(store, key);
};
