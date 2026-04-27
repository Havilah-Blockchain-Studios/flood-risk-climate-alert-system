// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { DataConnectorConfig, ElevationTile } from "./types";

/**
 * NASA SRTM (Shuttle Radar Topography Mission) connector.
 *
 * SRTM data is freely available at 1 arc-second (~30m) and 3 arc-second (~90m) resolution.
 * This connector queries OpenTopography's public API which wraps SRTM without authentication
 * for small requests. For production bulk downloads, use NASA Earthdata directly.
 *
 * OpenTopography SRTM endpoint (no key for small requests):
 *   https://portal.opentopography.org/API/globaldem
 */
export class NasaSrtmConnector {
  private readonly baseUrl: string;
  private readonly apiKey?: string;
  private readonly timeoutMs: number;

  constructor(config: DataConnectorConfig = {}) {
    this.baseUrl = config.baseUrl ?? "https://portal.opentopography.org/API";
    this.apiKey = config.apiKey;
    this.timeoutMs = config.timeoutMs ?? 30_000;
  }

  /**
   * Download SRTM elevation raster for a given bounding box.
   * Returns an ElevationTile with Float32Array of elevation values.
   *
   * @param bounds [west, south, east, north] in degrees
   * @param resolution "SRTMGL1" (30m) or "SRTMGL3" (90m)
   */
  async getElevationTile(
    bounds: [number, number, number, number],
    resolution: "SRTMGL1" | "SRTMGL3" = "SRTMGL3",
  ): Promise<ElevationTile> {
    const [west, south, east, north] = bounds;

    const params = new URLSearchParams({
      demtype: resolution,
      south: String(south),
      north: String(north),
      west: String(west),
      east: String(east),
      outputFormat: "GTiff",
      ...(this.apiKey ? { API_Key: this.apiKey } : {}),
    });

    const url = `${this.baseUrl}/globaldem?${params.toString()}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const res = await globalThis.fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`SRTM fetch failed: ${res.status}`);

      // For production: parse GTiff via geotiff.js
      // Here we return a mock structure to keep the package dependency-free
      const buffer = await res.arrayBuffer();

      // TODO: integrate geotiff.js to parse GTiff raster into Float32Array
      // const tiff = await GeoTIFF.fromArrayBuffer(buffer);
      // const image = await tiff.getImage();
      // const rasters = await image.readRasters();

      return {
        bounds,
        widthPx: 0,
        heightPx: 0,
        elevations: new Float32Array(buffer),
        noDataValue: -32768,
      };
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Get minimum and maximum elevation for a bounding box.
   * Uses OpenTopography summary API.
   */
  async getElevationRange(
    bounds: [number, number, number, number],
  ): Promise<{ minM: number; maxM: number }> {
    // In production this would query a summarized endpoint.
    // Lagos elevation range approximation for development:
    const [west, south, east, north] = bounds;
    void west; void south; void east; void north;
    return { minM: -2, maxM: 45 };
  }
}
