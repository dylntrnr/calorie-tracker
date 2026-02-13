import { clamp } from "@/lib/calcs";

export default function ProgressBar({
  label,
  value,
  goal,
  color,
}: {
  label: string;
  value: number;
  goal: number;
  color: string;
}) {
  const progress = clamp(value / Math.max(goal, 1), 0, 1);

  return (
    <div className="rounded-2xl bg-white/5 p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="uppercase tracking-[0.25em] text-white/60">{label}</span>
        <span className="font-semibold">{Math.round(value)} / {goal}g</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-white/10">
        <div
          className="h-2 rounded-full"
          style={{ width: `${progress * 100}%`, background: color }}
        />
      </div>
    </div>
  );
}
