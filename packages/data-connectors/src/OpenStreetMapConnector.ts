// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { DataConnectorConfig, OsmDrainageFeature } from "./types";

/**
 * OpenStreetMap connector via Overpass API.
 * Fetches drainage infrastructure, roads, and buildings within a bounding box.
 */
export class OpenStreetMapConnector {
  private readonly overpassUrl: string;
  private readonly timeoutMs: number;

  constructor(config: DataConnectorConfig = {}) {
    this.overpassUrl = config.baseUrl ?? "https://overpass-api.de/api/interpreter";
    this.timeoutMs = config.timeoutMs ?? 30_000;
  }

  /**
   * Fetch drainage ways (canals, drains, ditches, rivers) within a bounding box.
   * @param bounds [south, west, north, east] in degrees (Overpass order)
   */
  async getDrainageNetwork(
    bounds: [number, number, number, number],
  ): Promise<OsmDrainageFeature[]> {
    const [south, west, north, east] = bounds;
    const bbox = `${south},${west},${north},${east}`;

    const query = `
      [out:json][timeout:60];
      (
        way["waterway"~"^(canal|drain|ditch|stream|river)$"](${bbox});
      );
      out body geom;
    `;

    const data = await this.overpassQuery(query);
    return this.parseWays(data.elements ?? []);
  }

  /**
   * Fetch roads that may be flood-affected.
   */
  async getRoadNetwork(
    bounds: [number, number, number, number],
  ): Promise<OsmDrainageFeature[]> {
    const [south, west, north, east] = bounds;
    const bbox = `${south},${west},${north},${east}`;

    const query = `
      [out:json][timeout:60];
      (
        way["highway"~"^(primary|secondary|tertiary|residential)$"](${bbox});
      );
      out body geom;
    `;

    const data = await this.overpassQuery(query);
    return this.parseWays(data.elements ?? []);
  }

  private parseWays(elements: any[]): OsmDrainageFeature[] {
    return elements
      .filter((el) => el.type === "way" && Array.isArray(el.geometry))
      .map((el) => ({
        id: String(el.id),
        type: (el.tags?.waterway ?? el.tags?.highway ?? "drain") as OsmDrainageFeature["type"],
        tags: el.tags ?? {},
        coordinates: (el.geometry as Array<{ lon: number; lat: number }>).map(
          ({ lon, lat }) => [lon, lat] as [number, number],
        ),
      }));
  }

  private async overpassQuery(query: string): Promise<any> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const res = await globalThis.fetch(this.overpassUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Overpass query failed: ${res.status}`);
      return res.json();
    } finally {
      clearTimeout(timer);
    }
  }
}
