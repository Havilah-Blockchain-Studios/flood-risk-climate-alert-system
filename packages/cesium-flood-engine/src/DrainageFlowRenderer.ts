// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { DrainageFeature } from "./types";

/**
 * DrainageFlowRenderer renders drainage network features (canals, drains, rivers)
 * as polylines with color-coded overflow indicators.
 */
export class DrainageFlowRenderer {
  private viewer: any;
  private entities: any[] = [];

  constructor(viewer: any) {
    this.viewer = viewer;
  }

  render(features: DrainageFeature[]) {
    this.clear();

    const Cesium = (globalThis as any).Cesium;

    for (const feature of features) {
      const positions = Cesium.Cartesian3.fromDegreesArray(
        feature.coordinates.flatMap(([lon, lat]) => [lon, lat]),
      );

      const color = feature.isOverflowing
        ? Cesium.Color.fromCssColorString("#ef4444")
        : feature.type === "river"
          ? Cesium.Color.fromCssColorString("#3b82f6")
          : Cesium.Color.fromCssColorString("#60a5fa").withAlpha(0.7);

      const entity = this.viewer.entities.add({
        id: `drainage-${feature.id}`,
        polyline: {
          positions,
          width: feature.type === "river" ? 3 : 1.5,
          material: color,
          clampToGround: true,
        },
      });

      this.entities.push(entity);
    }
  }

  clear() {
    if (this.viewer.isDestroyed()) return;
    for (const entity of this.entities) {
      this.viewer.entities.remove(entity);
    }
    this.entities = [];
  }
}
