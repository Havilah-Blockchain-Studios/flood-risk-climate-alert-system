// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { FloodSimulationOptions, WaterLevel } from "./types";

/**
 * FloodSimulator controls a time-stepped water level animation in a Cesium viewer.
 * It manages a water surface entity that rises based on DEM/terrain data.
 *
 * Usage (in a Next.js/React client component):
 *   const sim = new FloodSimulator(viewer, options);
 *   sim.start();   // begins animation
 *   sim.stop();    // pauses
 *   sim.setLevel(3.5);  // jump to 3.5m
 *   sim.dispose(); // cleanup
 */
export class FloodSimulator {
  private viewer: any;
  private options: Required<FloodSimulationOptions>;
  private waterEntity: any | null = null;
  private animationFrameId: ReturnType<typeof setTimeout> | null = null;
  private currentStep = 0;
  private isRunning = false;

  constructor(viewer: any, options: FloodSimulationOptions) {
    this.viewer = viewer;
    this.options = {
      waterColor: { r: 0.23, g: 0.51, b: 0.96, a: 0.45 },
      timesteps: 72,
      frameDuration: 1,
      ...options,
    };
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.tick();
  }

  stop() {
    this.isRunning = false;
    if (this.animationFrameId) {
      clearTimeout(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  setLevel(meters: number) {
    this.options.waterLevelMeters = meters;
    this.updateWaterEntity(meters);
  }

  getCurrentLevel(): WaterLevel {
    return {
      elevation: this.options.waterLevelMeters,
      timestamp: new Date(),
      riseRateMetersPerHour: 0.15,
    };
  }

  private tick() {
    if (!this.isRunning) return;

    const progress = this.currentStep / this.options.timesteps;
    const level = this.options.waterLevelMeters * progress;
    this.updateWaterEntity(level);

    this.currentStep = (this.currentStep + 1) % (this.options.timesteps + 1);

    this.animationFrameId = setTimeout(
      () => this.tick(),
      this.options.frameDuration * 1000,
    );
  }

  private updateWaterEntity(levelMeters: number) {
    const Cesium = (globalThis as any).Cesium;
    if (!Cesium || !this.viewer) return;

    const [west, south, east, north] = this.options.bounds;
    const { r, g, b, a } = this.options.waterColor;

    if (this.waterEntity) {
      this.viewer.entities.remove(this.waterEntity);
    }

    if (levelMeters <= 0) {
      this.waterEntity = null;
      return;
    }

    this.waterEntity = this.viewer.entities.add({
      id: `flood-water-surface`,
      polygon: {
        hierarchy: new Cesium.PolygonHierarchy(
          Cesium.Cartesian3.fromDegreesArray([
            west, south,
            east, south,
            east, north,
            west, north,
          ]),
        ),
        height: levelMeters,
        material: new Cesium.ColorMaterialProperty(
          new Cesium.Color(r, g, b, a),
        ),
        outline: false,
      },
    });
  }

  dispose() {
    this.stop();
    if (this.waterEntity && !this.viewer.isDestroyed()) {
      this.viewer.entities.remove(this.waterEntity);
    }
    this.waterEntity = null;
  }
}
