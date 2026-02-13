export type MealType = "breakfast" | "lunch" | "dinner" | "snacks";

export type MacroTotals = {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

export type FoodItem = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize?: string;
  barcode?: string;
};

export type DayMeals = Record<MealType, FoodItem[]>;

export type DayLog = {
  meals: DayMeals;
};

export type Settings = {
  calorieGoal: number;
  proteinGoal: number;
  carbGoal: number;
  fatGoal: number;
  weightUnit: "lbs" | "kg";
};

export type WeightEntry = {
  date: string;
  weight: number;
};

export type Recipe = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servings: number;
};

export type SavedFood = {
  barcode: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

export type Store = {
  settings: Settings;
  days: Record<string, DayLog>;
  weights: WeightEntry[];
  recipes: Recipe[];
  foods: SavedFood[];
};
