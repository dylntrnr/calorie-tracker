import { SavedFood } from "./types";

export type ParsedQR =
  | { type: "recipe"; name: string; calories: number; protein: number; carbs: number; fat: number }
  | { type: "barcode"; code: string }
  | { type: "unknown" };

export const parseQRData = (raw: string): ParsedQR => {
  if (!raw) return { type: "unknown" };
  const trimmed = raw.trim();
  if (/^\d{8,14}$/.test(trimmed)) {
    return { type: "barcode", code: trimmed };
  }
  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    if (
      typeof parsed?.name === "string" &&
      typeof parsed?.cal === "number" &&
      typeof parsed?.p === "number" &&
      typeof parsed?.c === "number" &&
      typeof parsed?.f === "number"
    ) {
      return {
        type: "recipe",
        name: parsed.name,
        calories: parsed.cal,
        protein: parsed.p,
        carbs: parsed.c,
        fat: parsed.f,
      };
    }
  } catch {
    // ignore
  }
  return { type: "unknown" };
};

export const qrFromFood = (food: SavedFood) =>
  JSON.stringify({
    name: food.name,
    cal: food.calories,
    p: food.protein,
    c: food.carbs,
    f: food.fat,
  });
