import { DayMeals, MacroTotals } from "./types";

export const sumMacros = (items: MacroTotals[]): MacroTotals =>
  items.reduce(
    (acc, item) => ({
      calories: acc.calories + (item.calories || 0),
      protein: acc.protein + (item.protein || 0),
      carbs: acc.carbs + (item.carbs || 0),
      fat: acc.fat + (item.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

export const calcMealTotals = (meals: DayMeals): Record<string, MacroTotals> => {
  const entries = Object.entries(meals).map(([meal, items]) => [
    meal,
    sumMacros(items),
  ]);
  return Object.fromEntries(entries);
};

export const calcDayTotals = (meals: DayMeals): MacroTotals => {
  const totals = calcMealTotals(meals);
  return sumMacros(Object.values(totals));
};

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);
