"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import WeightChart from "@/components/WeightChart";
import { formatDateKey, toDate } from "@/lib/date";
import { useStore } from "@/lib/useStore";

const ranges = [
  { label: "7 days", value: 7 },
  { label: "30 days", value: 30 },
  { label: "All time", value: 0 },
];

export default function WeightPage() {
  const { store, actions } = useStore();
  const [weight, setWeight] = useState("");
  const [range, setRange] = useState(7);

  const entries = useMemo(() => {
    if (range === 0) return store.weights;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - range);
    return store.weights.filter((entry) => toDate(entry.date) >= cutoff);
  }, [range, store.weights]);

  const addWeight = () => {
    if (!weight) return;
    actions.addWeight({
      date: formatDateKey(new Date()),
      weight: Number(weight),
    });
    setWeight("");
  };

  return (
    <AppShell title="Weight" subtitle="Track progress over time">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Log weight</label>
        <div className="mt-3 flex gap-2">
          <input
            value={weight}
            onChange={(event) => setWeight(event.target.value)}
            type="number"
            placeholder={`Weight (${store.settings.weightUnit})`}
            className="flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
          />
          <button
            onClick={addWeight}
            className="rounded-2xl bg-white px-4 py-3 text-xs uppercase tracking-[0.3em] text-black"
          >
            Save
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {ranges.map((option) => (
          <button
            key={option.label}
            onClick={() => setRange(option.value)}
            className={`rounded-full px-3 py-2 text-xs uppercase tracking-[0.2em] ${
              range === option.value ? "bg-white text-black" : "bg-white/10 text-white/70"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <WeightChart entries={entries} />
    </AppShell>
  );
}
