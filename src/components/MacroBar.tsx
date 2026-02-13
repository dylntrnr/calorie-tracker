import { MacroTotals } from "@/lib/types";

const MacroPill = ({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) => (
  <div className="flex flex-1 items-center justify-between rounded-full bg-white/5 px-4 py-2 text-xs">
    <span className="uppercase tracking-[0.2em] text-white/60">{label}</span>
    <span className="text-sm font-semibold" style={{ color }}>
      {Math.round(value)}g
    </span>
  </div>
);

export default function MacroBar({ totals }: { totals: MacroTotals }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs uppercase tracking-[0.3em] text-white/50">Macros</div>
      <div className="flex flex-col gap-2">
        <MacroPill label="Protein" value={totals.protein} color="#6ee7b7" />
        <MacroPill label="Carbs" value={totals.carbs} color="#60a5fa" />
        <MacroPill label="Fat" value={totals.fat} color="#fb923c" />
      </div>
    </div>
  );
}
