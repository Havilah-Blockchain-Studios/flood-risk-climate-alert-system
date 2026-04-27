// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useFloodStore } from "@/store/floodStore";
import { clsx } from "clsx";

const WATER_LEVEL_PRESETS = [
  { label: "Dry", level: 0, color: "text-slate-400" },
  { label: "Low", level: 1, color: "text-risk-low" },
  { label: "Medium", level: 3, color: "text-risk-medium" },
  { label: "High", level: 5, color: "text-risk-high" },
  { label: "Extreme", level: 8, color: "text-risk-extreme" },
] as const;

export function WaterLevelControls() {
  const { waterLevelMeters, setWaterLevel, isSimulating, toggleSimulation } = useFloodStore();

  return (
    <div className="absolute top-4 right-4 panel w-64">
      <div className="panel-header flex items-center justify-between">
        <span>Water Level Simulation</span>
        <span className="text-flood-400 font-mono text-xs">{waterLevelMeters.toFixed(1)}m</span>
      </div>
      <div className="panel-body space-y-4">
        {/* Slider */}
        <div>
          <input
            type="range"
            min={0}
            max={10}
            step={0.1}
            value={waterLevelMeters}
            onChange={(e) => setWaterLevel(parseFloat(e.target.value))}
            className="w-full accent-flood-500"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0m</span>
            <span>5m</span>
            <span>10m</span>
          </div>
        </div>

        {/* Presets */}
        <div className="grid grid-cols-5 gap-1">
          {WATER_LEVEL_PRESETS.map(({ label, level, color }) => (
            <button
              key={label}
              onClick={() => setWaterLevel(level)}
              className={clsx(
                "text-xs py-1 px-0.5 rounded border border-slate-700 hover:border-flood-500 transition-colors",
                waterLevelMeters === level ? "bg-flood-900 border-flood-500" : "bg-surface-elevated",
                color,
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Animate button */}
        <button
          onClick={toggleSimulation}
          className={clsx(
            "w-full py-2 rounded-lg text-sm font-medium transition-colors",
            isSimulating
              ? "bg-risk-high hover:bg-red-600 text-white"
              : "bg-flood-600 hover:bg-flood-500 text-white",
          )}
        >
          {isSimulating ? "Stop Animation" : "Animate Flood Rise"}
        </button>
      </div>
    </div>
  );
}
