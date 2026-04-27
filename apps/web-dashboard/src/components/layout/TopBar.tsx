// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useFloodStore } from "@/store/floodStore";

const CITIES = [
  { id: "lagos", name: "Lagos", lon: 3.3792, lat: 6.5244 },
  { id: "abuja", name: "Abuja", lon: 7.4898, lat: 9.0765 },
  { id: "kano", name: "Kano", lon: 8.5167, lat: 12.0 },
  { id: "ibadan", name: "Ibadan", lon: 3.9, lat: 7.3775 },
] as const;

export function TopBar() {
  const { activeCity, setActiveCity, alertCount } = useFloodStore();

  return (
    <header className="h-12 bg-surface-card border-b border-slate-700 flex items-center px-4 gap-4 flex-shrink-0 z-10">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-flood-600 flex items-center justify-center text-xs font-bold text-white">
          F
        </div>
        <span className="text-sm font-semibold text-slate-200 hidden sm:block">
          Flood Risk Alert System
        </span>
      </div>

      <div className="h-5 w-px bg-slate-700" />

      {/* City selector */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500">City:</span>
        <div className="flex gap-1">
          {CITIES.map((city) => (
            <button
              key={city.id}
              onClick={() => setActiveCity(city.id)}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                activeCity === city.id
                  ? "bg-flood-700 text-flood-100"
                  : "text-slate-400 hover:text-slate-200 hover:bg-surface-elevated"
              }`}
            >
              {city.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1" />

      {/* Alert badge */}
      {alertCount > 0 && (
        <div className="flex items-center gap-2 bg-risk-high/20 border border-risk-high/40 rounded-full px-3 py-1">
          <span className="w-2 h-2 rounded-full bg-risk-high animate-pulse" />
          <span className="text-xs text-red-300 font-medium">{alertCount} Active Alert{alertCount > 1 ? "s" : ""}</span>
        </div>
      )}

      {/* Status */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <span className="w-1.5 h-1.5 rounded-full bg-risk-low" />
        <span>Live</span>
      </div>
    </header>
  );
}
