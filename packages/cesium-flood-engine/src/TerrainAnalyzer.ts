// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { TerrainProfile } from "./types";

/**
 * TerrainAnalyzer queries Cesium terrain tile services (e.g. Cesium World Terrain backed
 * by NASA SRTM) to build elevation profiles and calculate flood inundation extents.
 */
export class TerrainAnalyzer {
  private terrainProvider: any;

  constructor(terrainProvider: any) {
    this.terrainProvider = terrainProvider;
  }

  /**
   * Sample terrain elevation along a transect from (startLon, startLat) to (endLon, endLat).
   * Returns ordered elevation samples.
   */
  async sampleTransect(
    startLon: number,
    startLat: number,
    endLon: number,
    endLat: number,
    sampleCount = 50,
  ): Promise<TerrainProfile> {
    const Cesium = (globalThis as any).Cesium;

    const positions = Array.from({ length: sampleCount }, (_, i) => {
      const t = i / (sampleCount - 1);
      return Cesium.Cartographic.fromDegrees(
        startLon + (endLon - startLon) * t,
        startLat + (endLat - startLat) * t,
      );
    });

    const sampledPositions = await Cesium.sampleTerrainMostDetailed(
      this.terrainProvider,
      positions,
    );

    const samples = sampledPositions.map((carto: any, i: number) => ({
      lon: Cesium.Math.toDegrees(carto.longitude),
      lat: Cesium.Math.toDegrees(carto.latitude),
      elevation: carto.height,
    }));

    const elevations = samples.map((s: { elevation: number }) => s.elevation);
    return {
      samples,
      minElevation: Math.min(...elevations),
      maxElevation: Math.max(...elevations),
    };
  }

  /**
   * Estimate the fraction of terrain below a given water level within a bounding box.
   * Uses a grid sample approach. Approximate — for precision use PostGIS raster queries.
   */
  async estimateInundationFraction(
    bounds: [number, number, number, number],
    waterLevelMeters: number,
    resolution = 20,
  ): Promise<number> {
    const Cesium = (globalThis as any).Cesium;
    const [west, south, east, north] = bounds;

    const positions: any[] = [];
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const lon = west + ((east - west) * i) / (resolution - 1);
        const lat = south + ((north - south) * j) / (resolution - 1);
        positions.push(Cesium.Cartographic.fromDegrees(lon, lat));
      }
    }

    const sampled = await Cesium.sampleTerrainMostDetailed(
      this.terrainProvider,
      positions,
    );

    const flooded = sampled.filter((p: any) => p.height <= waterLevelMeters).length;
    return flooded / sampled.length;
  }
}
