// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useEffect, useRef } from "react";
import type { Viewer, Primitive } from "cesium";
import { useFloodStore } from "@/store/floodStore";

/**
 * Manages Cesium flood simulation layers:
 *   - Water surface primitive (translucent blue plane at elevation)
 *   - Flood zone GeoJSON overlay
 *   - Drainage network from OSM
 */
export function useFloodLayers(viewer: Viewer | null, isReady: boolean) {
  const { waterLevelMeters, activeLayers } = useFloodStore();
  const waterPrimitiveRef = useRef<Primitive | null>(null);

  // Water surface: update elevation when slider changes
  useEffect(() => {
    if (!viewer || !isReady) return;

    const Cesium = (window as any).Cesium;

    // Remove existing water primitive
    if (waterPrimitiveRef.current) {
      viewer.scene.primitives.remove(waterPrimitiveRef.current);
      waterPrimitiveRef.current = null;
    }

    if (waterLevelMeters <= 0) return;

    // Lagos center approx bounding box at specified water elevation
    const waterElevation = waterLevelMeters;
    const lagosCenter = Cesium.Cartesian3.fromDegrees(3.3792, 6.5244, waterElevation);

    // Create a semi-transparent water plane using a polygon
    const waterEntity = viewer.entities.add({
      id: `water-surface-${Date.now()}`,
      polygon: {
        hierarchy: Cesium.PolygonHierarchy.fromPositionArray(
          Cesium.Cartesian3.fromDegreesArrayHeights([
            2.7, 6.0, waterElevation,
            4.1, 6.0, waterElevation,
            4.1, 7.0, waterElevation,
            2.7, 7.0, waterElevation,
          ]),
        ),
        material: new Cesium.ColorMaterialProperty(Cesium.Color.fromCssColorString("#3b82f6").withAlpha(0.4)),
        outline: false,
        height: waterElevation,
        perPositionHeight: false,
      },
    });

    return () => {
      if (!viewer.isDestroyed()) {
        viewer.entities.remove(waterEntity);
      }
    };
  }, [viewer, isReady, waterLevelMeters]);

  // Load GeoJSON flood zones layer
  useEffect(() => {
    if (!viewer || !isReady) return;
    if (!activeLayers.includes("floodZones")) return;

    const Cesium = (window as any).Cesium;
    let dataSource: any;

    Cesium.GeoJsonDataSource.load("/data/lagos-flood-zones.geojson", {
      stroke: Cesium.Color.fromCssColorString("#ef4444"),
      fill: Cesium.Color.fromCssColorString("#ef4444").withAlpha(0.3),
      strokeWidth: 2,
    })
      .then((ds: any) => {
        if (!viewer.isDestroyed()) {
          viewer.dataSources.add(ds);
          dataSource = ds;
        }
      })
      .catch(() => {
        // GeoJSON not available in dev — silently skip
      });

    return () => {
      if (dataSource && !viewer.isDestroyed()) {
        viewer.dataSources.remove(dataSource);
      }
    };
  }, [viewer, isReady, activeLayers]);
}
