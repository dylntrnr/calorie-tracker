import Link from "next/link";
import { FoodItem, MealType } from "@/lib/types";
import { sumMacros } from "@/lib/calcs";

const mealLabels: Record<MealType, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snacks: "Snacks",
};

export default function MealSection({
  meal,
  items,
  onRemove,
}: {
  meal: MealType;
  items: FoodItem[];
  onRemove?: (id: string) => void;
}) {
  const totals = sumMacros(items);

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{mealLabels[meal]}</h3>
          <p className="text-xs text-white/60">{Math.round(totals.calories)} kcal</p>
        </div>
        <Link
          href={`/add?meal=${meal}`}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black"
        >
          +
        </Link>
      </div>
      <div className="mt-3 space-y-2">
        {items.length === 0 && (
          <p className="text-sm text-white/50">No items yet.</p>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-2xl bg-black/30 px-3 py-2 text-sm"
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-xs text-white/60">
                {item.servingSize ?? "1 serving"} · {Math.round(item.calories)} kcal
              </p>
            </div>
            {onRemove && (
              <button
                onClick={() => onRemove(item.id)}
                className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70"
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
