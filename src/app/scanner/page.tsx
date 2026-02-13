"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import AppShell from "@/components/AppShell";
import { parseQRData } from "@/lib/qr";
import { useStore } from "@/lib/useStore";
import { MealType } from "@/lib/types";

const BarcodeScanner = dynamic(() => import("@/components/BarcodeScanner"), {
  ssr: false,
});

const MEALS: MealType[] = ["breakfast", "lunch", "dinner", "snacks"];

type ScanResult = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  source: "barcode" | "recipe" | "manual";
};

export default function ScannerPage() {
  const { actions } = useStore();
  const [status, setStatus] = useState("Ready to scan");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [meal, setMeal] = useState<MealType>("breakfast");
  const [manualName, setManualName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const lookupBarcode = async (barcode: string) => {
    setStatus("Looking up barcode...");
    const response = await fetch(
      `https://world.openfoodfacts.org/api/v2/product/${barcode}.json`
    );
    const data = await response.json();
    if (!data?.product) {
      throw new Error("Barcode not found");
    }
    const product = data.product;
    const nutriments = product.nutriments ?? {};
    const calories = Number(nutriments["energy-kcal_100g"] ?? 0);
    const protein = Number(nutriments["proteins_100g"] ?? 0);
    const carbs = Number(nutriments["carbohydrates_100g"] ?? 0);
    const fat = Number(nutriments["fat_100g"] ?? 0);
    return {
      name: product.product_name ?? "Scanned Food",
      calories,
      protein,
      carbs,
      fat,
      servingSize: product.serving_size ?? "100g",
    };
  };

  const handleScan = useCallback(
    async (decodedText: string) => {
      if (result) return;
      setError(null);
      const parsed = parseQRData(decodedText);
      if (parsed.type === "recipe") {
        setResult({
          name: parsed.name,
          calories: parsed.calories,
          protein: parsed.protein,
          carbs: parsed.carbs,
          fat: parsed.fat,
          source: "recipe",
        });
        setStatus("Recipe scanned");
        return;
      }
      if (parsed.type === "barcode") {
        try {
          const food = await lookupBarcode(parsed.code);
          setResult({
            name: food.name,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
            source: "barcode",
          });
          actions.addSavedFood({
            barcode: parsed.code,
            name: food.name,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
          });
          setStatus("Found food from barcode");
        } catch (err) {
          setStatus("Barcode not found");
          setError("Barcode not found. Enter manually below.");
        }
        return;
      }
      setStatus("Unrecognized QR");
      setError("Unrecognized QR code. Try scanning again.");
    },
    [actions, result]
  );

  const addToMeal = () => {
    if (!result) return;
    actions.addMealItem(meal, {
      name: result.name,
      calories: result.calories,
      protein: result.protein,
      carbs: result.carbs,
      fat: result.fat,
      servingSize: "1 serving",
    });
    setResult(null);
    setStatus("Added to meal");
  };

  const addManual = () => {
    if (!manualName) return;
    const manual = {
      name: manualName,
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      source: "manual" as const,
    };
    setResult(manual);
    setManualName("");
  };

  return (
    <AppShell title="Scanner" subtitle={status}>
      <BarcodeScanner
        onScan={handleScan}
        onError={(message) => {
          setError(message);
          setStatus("Camera error");
        }}
      />

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Meal</label>
        <div className="mt-3 grid grid-cols-4 gap-2 text-xs">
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

      {result && (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Result</p>
              <h3 className="text-lg font-semibold">{result.name}</h3>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/60">
              {result.source}
            </span>
          </div>
          <div className="mt-3 text-sm text-white/70">
            {result.calories} kcal · P {result.protein}g · C {result.carbs}g · F {result.fat}g
          </div>
          <button
            onClick={addToMeal}
            className="mt-4 w-full rounded-full bg-white px-4 py-3 text-xs uppercase tracking-[0.3em] text-black"
          >
            Add to Meal
          </button>
        </div>
      )}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Manual fallback</label>
        <div className="mt-3 flex gap-2">
          <input
            value={manualName}
            onChange={(event) => setManualName(event.target.value)}
            placeholder="Food name"
            className="flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
          />
          <button
            onClick={addManual}
            className="rounded-2xl bg-white px-4 py-3 text-xs uppercase tracking-[0.3em] text-black"
          >
            Add
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
      </div>
    </AppShell>
  );
}
