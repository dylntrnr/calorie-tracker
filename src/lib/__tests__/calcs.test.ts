import { calcDayTotals, calcMealTotals } from "../calcs";
import { DayMeals } from "../types";

describe("calcs", () => {
  const meals: DayMeals = {
    breakfast: [
      { id: "1", name: "Eggs", calories: 200, protein: 14, carbs: 2, fat: 14 },
    ],
    lunch: [
      { id: "2", name: "Salad", calories: 300, protein: 10, carbs: 30, fat: 15 },
    ],
    dinner: [],
    snacks: [
      { id: "3", name: "Yogurt", calories: 120, protein: 12, carbs: 8, fat: 3 },
    ],
  };

  it("sums meal totals", () => {
    const totals = calcMealTotals(meals);
    expect(totals.breakfast.calories).toBe(200);
    expect(totals.lunch.protein).toBe(10);
  });

  it("sums day totals", () => {
    const totals = calcDayTotals(meals);
    expect(totals.calories).toBe(620);
    expect(totals.protein).toBe(36);
    expect(totals.carbs).toBe(40);
    expect(totals.fat).toBe(32);
  });
});
