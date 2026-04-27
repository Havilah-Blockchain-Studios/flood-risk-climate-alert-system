// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useEffect, useRef } from "react";
import { useFloodStore } from "@/store/floodStore";
import { WaterLevelControls } from "./WaterLevelControls";
import { LayerTogglePanel } from "./LayerTogglePanel";
import { CoordinateDisplay } from "./CoordinateDisplay";
import { SimulationTimeline } from "./SimulationTimeline";
import { useCesiumViewer } from "@/hooks/useCesiumViewer";
import { useFloodLayers } from "@/hooks/useFloodLayers";
import { useRealTimeAlerts } from "@/hooks/useRealTimeAlerts";

export default function FloodViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { activeCity } = useFloodStore();

  const { viewer, isReady } = useCesiumViewer(containerRef, activeCity);
  useFloodLayers(viewer, isReady);
  useRealTimeAlerts(viewer);

  return (
    <div className="relative w-full h-full">
      {/* Cesium mount point */}
      <div ref={containerRef} className="absolute inset-0" />

      {/* Overlays rendered on top of the 3D scene */}
      {isReady && (
        <>
          <WaterLevelControls />
          <LayerTogglePanel />
          <SimulationTimeline />
          <CoordinateDisplay viewer={viewer} />

          {/* Attribution overlay */}
          <div className="absolute bottom-4 right-4 text-xs text-slate-500 bg-surface-card/70 px-2 py-1 rounded">
            Terrain: NASA SRTM | Map: OpenStreetMap | Imagery: Cesium Ion
          </div>
        </>
      )}
    </div>
  );
}
