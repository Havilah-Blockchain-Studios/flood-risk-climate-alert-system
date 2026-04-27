// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useEffect, useState } from "react";
import type { Viewer } from "cesium";

interface Props {
  viewer: Viewer | null;
}

interface Coords {
  lon: number;
  lat: number;
  alt: number;
}

export function CoordinateDisplay({ viewer }: Props) {
  const [coords, setCoords] = useState<Coords | null>(null);

  useEffect(() => {
    if (!viewer) return;

    const handler = new (window as any).Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    handler.setInputAction((movement: any) => {
      const cartesian = viewer.camera.pickEllipsoid(movement.endPosition);
      if (cartesian) {
        const carto = (window as any).Cesium.Cartographic.fromCartesian(cartesian);
        const Cesium = (window as any).Cesium;
        setCoords({
          lon: Cesium.Math.toDegrees(carto.longitude),
          lat: Cesium.Math.toDegrees(carto.latitude),
          alt: carto.height,
        });
      }
    }, (window as any).Cesium.ScreenSpaceEventType.MOUSE_MOVE);

    return () => handler.destroy();
  }, [viewer]);

  if (!coords) return null;

  return (
    <div className="absolute bottom-4 left-4 bg-surface-card/80 border border-slate-700 rounded px-3 py-1.5 font-mono text-xs text-slate-400">
      {coords.lat.toFixed(6)}°N &nbsp; {coords.lon.toFixed(6)}°E &nbsp;|&nbsp; Alt:{" "}
      {coords.alt.toFixed(0)}m
    </div>
  );
}
