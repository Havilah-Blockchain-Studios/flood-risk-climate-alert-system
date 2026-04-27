// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useFloodStore } from "@/store/floodStore";
import { format } from "date-fns";

const HOURS = [0, 6, 12, 18, 24, 36, 48, 72];

export function SimulationTimeline() {
  const { simulationHour, setSimulationHour, baseTime } = useFloodStore();

  const currentTime = new Date(baseTime.getTime() + simulationHour * 3600 * 1000);

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 panel w-[520px]">
      <div className="panel-header flex items-center justify-between">
        <span>Simulation Timeline</span>
        <span className="text-flood-400 font-mono text-xs">
          {format(currentTime, "MMM d, yyyy HH:mm")} WAT
        </span>
      </div>
      <div className="panel-body">
        <input
          type="range"
          min={0}
          max={72}
          step={1}
          value={simulationHour}
          onChange={(e) => setSimulationHour(parseInt(e.target.value))}
          className="w-full accent-flood-500 mb-2"
        />
        <div className="flex justify-between text-xs text-slate-500">
          {HOURS.map((h) => (
            <span key={h} className={simulationHour >= h ? "text-flood-400" : ""}>
              +{h}h
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
