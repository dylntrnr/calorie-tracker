"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { DEFAULT_STORE } from "@/lib/storage";
import { Store } from "@/lib/types";
import { useStore } from "@/lib/useStore";

export default function SettingsPage() {
  const { store, actions } = useStore();
  const [settings, setSettings] = useState(store.settings);
  const [importError, setImportError] = useState<string | null>(null);

  const saveSettings = () => {
    actions.setSettings(settings);
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "calorie-tracker-data.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const importData = async (file: File | null) => {
    if (!file) return;
    setImportError(null);
    const content = await file.text();
    try {
      const parsed = JSON.parse(content) as Store;
      if (!parsed.settings || !parsed.days) {
        throw new Error("Invalid data");
      }
      actions.importData({ ...DEFAULT_STORE, ...parsed });
    } catch (err) {
      setImportError("Could not import that file. Check the JSON format.");
    }
  };

  return (
    <AppShell title="Settings" subtitle="Goals & preferences">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Goals</label>
        <div className="mt-3 grid gap-3">
          <input
            value={settings.calorieGoal}
            onChange={(event) =>
              setSettings({ ...settings, calorieGoal: Number(event.target.value) })
            }
            type="number"
            placeholder="Calories"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
          />
          <div className="grid grid-cols-3 gap-2">
            <input
              value={settings.proteinGoal}
              onChange={(event) =>
                setSettings({ ...settings, proteinGoal: Number(event.target.value) })
              }
              type="number"
              placeholder="Protein"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
            />
            <input
              value={settings.carbGoal}
              onChange={(event) =>
                setSettings({ ...settings, carbGoal: Number(event.target.value) })
              }
              type="number"
              placeholder="Carbs"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
            />
            <input
              value={settings.fatGoal}
              onChange={(event) =>
                setSettings({ ...settings, fatGoal: Number(event.target.value) })
              }
              type="number"
              placeholder="Fat"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setSettings({ ...settings, weightUnit: "lbs" })}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] ${
                settings.weightUnit === "lbs" ? "bg-white text-black" : "bg-white/10 text-white/70"
              }`}
            >
              lbs
            </button>
            <button
              onClick={() => setSettings({ ...settings, weightUnit: "kg" })}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] ${
                settings.weightUnit === "kg" ? "bg-white text-black" : "bg-white/10 text-white/70"
              }`}
            >
              kg
            </button>
          </div>
          <button
            onClick={saveSettings}
            className="w-full rounded-full bg-white px-4 py-3 text-xs uppercase tracking-[0.3em] text-black"
          >
            Save Settings
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs uppercase tracking-[0.3em] text-white/60">Data</label>
        <div className="mt-3 space-y-3">
          <button
            onClick={exportData}
            className="w-full rounded-full border border-white/20 px-4 py-3 text-xs uppercase tracking-[0.3em] text-white/70"
          >
            Export JSON
          </button>
          <input
            type="file"
            accept="application/json"
            onChange={(event) => importData(event.target.files?.[0] ?? null)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm"
          />
          {importError && <p className="text-sm text-red-300">{importError}</p>}
          <button
            onClick={() => actions.clearAll()}
            className="w-full rounded-full border border-red-400/40 px-4 py-3 text-xs uppercase tracking-[0.3em] text-red-200"
          >
            Clear All Data
          </button>
        </div>
      </div>
    </AppShell>
  );
}
