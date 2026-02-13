"use client";

import { useState } from "react";
import QRCode from "qrcode";
import AppShell from "@/components/AppShell";
import { useStore } from "@/lib/useStore";

const buildRecipePayload = (recipe: {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}) =>
  JSON.stringify({
    name: recipe.name,
    cal: recipe.calories,
    p: recipe.protein,
    c: recipe.carbs,
    f: recipe.fat,
  });

export default function RecipesPage() {
  const { store, actions } = useStore();
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");
  const [servings, setServings] = useState("1");
  const [qrPreview, setQrPreview] = useState<string | null>(null);
  const [qrName, setQrName] = useState<string | null>(null);
  const [quickMeal, setQuickMeal] = useState<"breakfast" | "lunch" | "dinner" | "snacks">(
    "lunch"
  );

  const createRecipe = () => {
    if (!name || !calories) return;
    actions.addRecipe({
      name,
      calories: Number(calories),
      protein: Number(protein || 0),
      carbs: Number(carbs || 0),
      fat: Number(fat || 0),
      servings: Number(servings || 1),
    });
    setName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");
    setServings("1");
  };

  const showQr = async (recipe: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  }) => {
    const payload = buildRecipePayload(recipe);
    const dataUrl = await QRCode.toDataURL(payload);
    setQrPreview(dataUrl);
    setQrName(recipe.name);
  };

  return (
    <AppShell title="Recipes" subtitle="Saved foods & recipes">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Create recipe</label>
        <div className="mt-3 grid gap-3">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Recipe name"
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
              value={servings}
              onChange={(event) => setServings(event.target.value)}
              placeholder="Servings"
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
            onClick={createRecipe}
            className="mt-2 w-full rounded-full bg-white px-4 py-3 text-xs uppercase tracking-[0.3em] text-black"
          >
            Save Recipe
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {store.recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="rounded-3xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">{recipe.name}</h3>
                <p className="text-sm text-white/60">
                  {recipe.calories} kcal · P {recipe.protein}g · C {recipe.carbs}g · F {recipe.fat}g
                </p>
              </div>
              <button
                onClick={() => showQr(recipe)}
                className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70"
              >
                QR
              </button>
            </div>
            <div className="mt-2 text-xs text-white/50">Servings: {recipe.servings}</div>
            <div className="mt-3 flex items-center gap-2">
              <select
                value={quickMeal}
                onChange={(event) =>
                  setQuickMeal(event.target.value as typeof quickMeal)
                }
                className="rounded-full border border-white/10 bg-black/30 px-3 py-2 text-xs uppercase tracking-[0.2em]"
              >
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snacks">Snacks</option>
              </select>
              <button
                onClick={() =>
                  actions.addMealItem(quickMeal, {
                    name: recipe.name,
                    calories: recipe.calories,
                    protein: recipe.protein,
                    carbs: recipe.carbs,
                    fat: recipe.fat,
                    servingSize: `${recipe.servings} serving${recipe.servings === 1 ? "" : "s"}`,
                  })
                }
                className="flex-1 rounded-full bg-white px-4 py-2 text-xs uppercase tracking-[0.2em] text-black"
              >
                Add to {quickMeal}
              </button>
            </div>
          </div>
        ))}
        {store.recipes.length === 0 && (
          <p className="text-sm text-white/60">No recipes saved yet.</p>
        )}
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Saved foods</label>
        <div className="mt-3 space-y-2">
          {store.foods.map((food) => (
            <div key={food.barcode} className="rounded-2xl bg-black/30 px-3 py-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">{food.name}</span>
                <span className="text-white/60">{food.calories} kcal</span>
              </div>
              <div className="text-xs text-white/50">
                P {food.protein}g · C {food.carbs}g · F {food.fat}g
              </div>
            </div>
          ))}
          {store.foods.length === 0 && (
            <p className="text-sm text-white/60">No saved foods yet.</p>
          )}
        </div>
      </div>

      {qrPreview && qrName && (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">QR for {qrName}</p>
          <img src={qrPreview} alt={`QR for ${qrName}`} className="mx-auto mt-4 h-48 w-48" />
          <button
            onClick={() => {
              setQrPreview(null);
              setQrName(null);
            }}
            className="mt-4 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70"
          >
            Close
          </button>
        </div>
      )}
    </AppShell>
  );
}
