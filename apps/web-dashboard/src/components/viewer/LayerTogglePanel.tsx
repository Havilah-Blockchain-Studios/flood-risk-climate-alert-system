// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useFloodStore } from "@/store/floodStore";
import { clsx } from "clsx";

const LAYERS = [
  { id: "floodZones", label: "Flood Zones", icon: "💧", description: "FEMA-style risk zones" },
  { id: "drainage", label: "Drainage Network", icon: "🌊", description: "OSM drainage infrastructure" },
  { id: "elevation", label: "Elevation Contours", icon: "⛰️", description: "SRTM terrain contours" },
  { id: "rainfall", label: "Rainfall Overlay", icon: "🌧️", description: "Historical rainfall heatmap" },
  { id: "shelters", label: "Shelters", icon: "🏥", description: "Emergency shelter locations" },
  { id: "roads", label: "Road Network", icon: "🛣️", description: "Accessibility & evacuation routes" },
] as const;

type LayerId = (typeof LAYERS)[number]["id"];

export function LayerTogglePanel() {
  const { activeLayers, toggleLayer } = useFloodStore();

  return (
    <div className="absolute top-4 left-4 panel w-56">
      <div className="panel-header">Map Layers</div>
      <div className="panel-body space-y-1">
        {LAYERS.map(({ id, label, icon, description }) => {
          const isActive = activeLayers.includes(id as LayerId);
          return (
            <button
              key={id}
              onClick={() => toggleLayer(id as LayerId)}
              className={clsx(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors text-sm",
                isActive
                  ? "bg-flood-900/60 border border-flood-700 text-flood-200"
                  : "hover:bg-surface-elevated text-slate-400 border border-transparent",
              )}
              title={description}
            >
              <span className="text-base">{icon}</span>
              <span className="flex-1 font-medium">{label}</span>
              <span
                className={clsx(
                  "w-2 h-2 rounded-full",
                  isActive ? "bg-flood-400" : "bg-slate-600",
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
