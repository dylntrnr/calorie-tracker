"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { WeightEntry } from "@/lib/types";
import { toDate } from "@/lib/date";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function WeightChart({ entries }: { entries: WeightEntry[] }) {
  const sorted = [...entries].sort((a, b) =>
    toDate(a.date).getTime() - toDate(b.date).getTime()
  );

  const data = {
    labels: sorted.map((entry) => entry.date.slice(5)),
    datasets: [
      {
        data: sorted.map((entry) => entry.weight),
        borderColor: "#22d3ee",
        backgroundColor: "rgba(34, 211, 238, 0.2)",
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const options = {
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255,255,255,0.05)" } },
      y: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255,255,255,0.05)" } },
    },
  } as const;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs uppercase tracking-[0.3em] text-white/60">Trend</div>
      <div className="mt-4">
        {sorted.length === 0 ? (
          <p className="text-sm text-white/60">No weight data yet.</p>
        ) : (
          <Line data={data} options={options} />
        )}
      </div>
    </div>
  );
}
