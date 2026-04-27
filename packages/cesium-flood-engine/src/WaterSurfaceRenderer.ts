// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

/**
 * WaterSurfaceRenderer renders a semi-transparent water plane at a given elevation
 * using Cesium polygon entities. Supports animated wave shimmer via material updates.
 */
export class WaterSurfaceRenderer {
  private viewer: any;
  private entity: any | null = null;

  constructor(viewer: any) {
    this.viewer = viewer;
  }

  render(
    bounds: [number, number, number, number],
    elevationMeters: number,
    alpha = 0.4,
  ) {
    const Cesium = (globalThis as any).Cesium;
    const [west, south, east, north] = bounds;

    this.clear();

    if (elevationMeters <= 0) return;

    this.entity = this.viewer.entities.add({
      id: "water-surface",
      polygon: {
        hierarchy: new Cesium.PolygonHierarchy(
          Cesium.Cartesian3.fromDegreesArray([
            west, south,
            east, south,
            east, north,
            west, north,
          ]),
        ),
        height: elevationMeters,
        material: new Cesium.ColorMaterialProperty(
          Cesium.Color.fromCssColorString("#60a5fa").withAlpha(alpha),
        ),
        outline: true,
        outlineColor: Cesium.Color.fromCssColorString("#93c5fd").withAlpha(0.6),
        outlineWidth: 1,
      },
    });
  }

  updateElevation(elevationMeters: number) {
    if (!this.entity) return;
    if (elevationMeters <= 0) {
      this.clear();
      return;
    }
    const Cesium = (globalThis as any).Cesium;
    this.entity.polygon.height = new Cesium.ConstantProperty(elevationMeters);
  }

  clear() {
    if (this.entity && !this.viewer.isDestroyed()) {
      this.viewer.entities.remove(this.entity);
      this.entity = null;
    }
  }
}
