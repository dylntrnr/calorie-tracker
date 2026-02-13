"use client";

import { useEffect } from "react";
import AppShell from "@/components/AppShell";
import MacroPie from "@/components/MacroPie";
import ProgressBar from "@/components/ProgressBar";
import { calcDayTotals } from "@/lib/calcs";
import { formatDateKey } from "@/lib/date";
import { useStore } from "@/lib/useStore";

export default function MacrosPage() {
  const { store, actions, hydrated } = useStore();
  const todayKey = formatDateKey(new Date());

  useEffect(() => {
    if (hydrated) actions.hydrateDay();
  }, [actions, hydrated]);

  const meals = store.days[todayKey]?.meals ?? {
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: [],
  };

  const totals = calcDayTotals(meals);

  return (
    <AppShell title="Macros" subtitle="Daily breakdown">
      <ProgressBar
        label="Protein"
        value={totals.protein}
        goal={store.settings.proteinGoal}
        color="#6ee7b7"
      />
      <ProgressBar
        label="Carbs"
        value={totals.carbs}
        goal={store.settings.carbGoal}
        color="#60a5fa"
      />
      <ProgressBar
        label="Fat"
        value={totals.fat}
        goal={store.settings.fatGoal}
        color="#fb923c"
      />
      <MacroPie totals={totals} />
    </AppShell>
  );
}
