"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import MacroBar from "@/components/MacroBar";
import MealSection from "@/components/MealSection";
import ProgressRing from "@/components/ProgressRing";
import { calcDayTotals } from "@/lib/calcs";
import { formatLongDate, formatDateKey } from "@/lib/date";
import { useStore } from "@/lib/useStore";
import { useEffect } from "react";

export default function HomePage() {
  const { store, actions, hydrated } = useStore();
  const todayKey = formatDateKey(new Date());

  useEffect(() => {
    if (hydrated) {
      actions.hydrateDay();
    }
  }, [actions, hydrated]);

  const today = store.days[todayKey];
  const meals = today?.meals ?? {
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: [],
  };

  const totals = calcDayTotals(meals);

  return (
    <AppShell title="Today" subtitle={formatLongDate(new Date())}>
      <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Daily Goal</p>
            <p className="text-2xl font-semibold">{store.settings.calorieGoal} kcal</p>
          </div>
          <Link
            href="/settings"
            className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70"
          >
            Edit
          </Link>
        </div>
        <div className="mt-6 flex items-center justify-center">
          <ProgressRing value={totals.calories} max={store.settings.calorieGoal} />
        </div>
      </section>

      <MacroBar totals={totals} />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Meals</h2>
        <Link href="/macros" className="text-xs uppercase tracking-[0.3em] text-white/60">
          Macros
        </Link>
      </div>

      <div className="space-y-4">
        <MealSection
          meal="breakfast"
          items={meals.breakfast}
          onRemove={(id) => actions.removeMealItem("breakfast", id)}
        />
        <MealSection
          meal="lunch"
          items={meals.lunch}
          onRemove={(id) => actions.removeMealItem("lunch", id)}
        />
        <MealSection
          meal="dinner"
          items={meals.dinner}
          onRemove={(id) => actions.removeMealItem("dinner", id)}
        />
        <MealSection
          meal="snacks"
          items={meals.snacks}
          onRemove={(id) => actions.removeMealItem("snacks", id)}
        />
      </div>
    </AppShell>
  );
}
