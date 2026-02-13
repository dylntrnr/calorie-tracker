"use client";

import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { MacroTotals } from "@/lib/types";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function MacroPie({ totals }: { totals: MacroTotals }) {
  const data = {
    labels: ["Protein", "Carbs", "Fat"],
    datasets: [
      {
        data: [totals.protein, totals.carbs, totals.fat],
        backgroundColor: ["#6ee7b7", "#60a5fa", "#fb923c"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
    },
  } as const;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs uppercase tracking-[0.3em] text-white/60">Macro Ratio</div>
      <div className="mt-4">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
}
