"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import { MealType } from "@/lib/types";
import { useStore } from "@/lib/useStore";

const MEALS: MealType[] = ["breakfast", "lunch", "dinner", "snacks"];

const QUICK_ITEMS = [
  { name: "Banana", calories: 105, protein: 1, carbs: 27, fat: 0 },
  { name: "Greek Yogurt", calories: 120, protein: 15, carbs: 8, fat: 3 },
  { name: "Chicken Breast", calories: 180, protein: 35, carbs: 0, fat: 4 },
];

export default function AddFoodPage() {
  return (
    <Suspense fallback={<div className="p-4 text-white/60">Loading...</div>}>
      <AddFoodContent />
    </Suspense>
  );
}

function AddFoodContent() {
  const { store, actions } = useStore();
  const params = useSearchParams();
  const presetMeal = params.get("meal") as MealType | null;

  const [meal, setMeal] = useState<MealType>(presetMeal ?? "breakfast");
  const [name, setName] = useState("");
  const [servingSize, setServingSize] = useState("1 serving");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");
  const [query, setQuery] = useState("");

  const filteredFoods = useMemo(() => {
    const search = query.toLowerCase();
    return store.foods.filter((food) =>
      food.name.toLowerCase().includes(search)
    );
  }, [query, store.foods]);

  const filteredRecipes = useMemo(() => {
    const search = query.toLowerCase();
    return store.recipes.filter((recipe) =>
      recipe.name.toLowerCase().includes(search)
    );
  }, [query, store.recipes]);

  const addManual = () => {
    if (!name || !calories) return;
    actions.addMealItem(meal, {
      name,
      calories: Number(calories),
      protein: Number(protein || 0),
      carbs: Number(carbs || 0),
      fat: Number(fat || 0),
      servingSize,
    });
    setName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");
  };

  return (
    <AppShell title="Add Food" subtitle="Search or add manually">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <div className="space-y-3">
          <label className="text-xs uppercase tracking-[0.3em] text-white/60">Meal</label>
          <div className="grid grid-cols-4 gap-2 text-xs">
            {MEALS.map((item) => (
              <button
                key={item}
                onClick={() => setMeal(item)}
                className={`rounded-full px-2 py-2 uppercase tracking-[0.2em] ${
                  meal === item ? "bg-white text-black" : "bg-white/10 text-white/70"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Search saved</label>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search foods or recipes"
          className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
        />
        <div className="mt-4 space-y-3">
          {filteredFoods.map((food) => (
            <button
              key={food.barcode}
              onClick={() =>
                actions.addMealItem(meal, {
                  name: food.name,
                  calories: food.calories,
                  protein: food.protein,
                  carbs: food.carbs,
                  fat: food.fat,
                  servingSize: "1 serving",
                })
              }
              className="w-full rounded-2xl bg-black/30 px-3 py-3 text-left"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{food.name}</span>
                <span className="text-white/60">{food.calories} kcal</span>
              </div>
            </button>
          ))}
          {filteredRecipes.map((recipe) => (
            <button
              key={recipe.id}
              onClick={() =>
                actions.addMealItem(meal, {
                  name: recipe.name,
                  calories: recipe.calories,
                  protein: recipe.protein,
                  carbs: recipe.carbs,
                  fat: recipe.fat,
                  servingSize: `${recipe.servings} serving${recipe.servings === 1 ? "" : "s"}`,
                })
              }
              className="w-full rounded-2xl bg-black/30 px-3 py-3 text-left"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{recipe.name}</span>
                <span className="text-white/60">{recipe.calories} kcal</span>
              </div>
            </button>
          ))}
          {filteredFoods.length === 0 && filteredRecipes.length === 0 && (
            <p className="text-sm text-white/60">No matches yet.</p>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Quick Add</label>
        <div className="mt-3 grid gap-2">
          {QUICK_ITEMS.map((item) => (
            <button
              key={item.name}
              onClick={() =>
                actions.addMealItem(meal, {
                  ...item,
                  servingSize: "1 serving",
                })
              }
              className="rounded-2xl bg-black/30 px-3 py-3 text-left text-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{item.name}</span>
                <span className="text-white/60">{item.calories} kcal</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Manual Entry</label>
        <div className="mt-3 grid gap-3">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Food name"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
          />
          <input
            value={servingSize}
            onChange={(event) => setServingSize(event.target.value)}
            placeholder="Serving size"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              value={calories}
              onChange={(event) => setCalories(event.target.value)}
              placeholder="Calories"
              type="number"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
            />
            <input
              value={protein}
              onChange={(event) => setProtein(event.target.value)}
              placeholder="Protein (g)"
              type="number"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
            />
            <input
              value={carbs}
              onChange={(event) => setCarbs(event.target.value)}
              placeholder="Carbs (g)"
              type="number"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
            />
            <input
              value={fat}
              onChange={(event) => setFat(event.target.value)}
              placeholder="Fat (g)"
              type="number"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
            />
          </div>
          <button
            onClick={addManual}
            className="mt-2 w-full rounded-full bg-white px-4 py-3 text-xs uppercase tracking-[0.3em] text-black"
          >
            Save to meal
          </button>
        </div>
      </div>
    </AppShell>
  );
}
