// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { TileCoordinate } from "./types";

/**
 * TerrainTileGenerator converts Web Mercator tile coordinates to bounding boxes
 * and generates tile grids for batch elevation downloads.
 */
export class TerrainTileGenerator {
  /**
   * Convert a Web Mercator tile coordinate to a WGS84 bounding box.
   * @returns [west, south, east, north] in degrees
   */
  static tileToBounds(tile: TileCoordinate): [number, number, number, number] {
    const n = Math.PI - (2 * Math.PI * tile.y) / Math.pow(2, tile.z);
    const north = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    const south = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n - (2 * Math.PI) / Math.pow(2, tile.z)) - Math.exp(-(n - (2 * Math.PI) / Math.pow(2, tile.z)))));
    const west = (tile.x / Math.pow(2, tile.z)) * 360 - 180;
    const east = ((tile.x + 1) / Math.pow(2, tile.z)) * 360 - 180;
    return [west, south, east, north];
  }

  /**
   * Convert a WGS84 coordinate to its tile coordinate at a given zoom level.
   */
  static coordToTile(lon: number, lat: number, zoom: number): TileCoordinate {
    const x = Math.floor(((lon + 180) / 360) * Math.pow(2, zoom));
    const latRad = (lat * Math.PI) / 180;
    const y = Math.floor(
      ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) *
        Math.pow(2, zoom),
    );
    return { z: zoom, x, y };
  }

  /**
   * Generate all tile coordinates covering a bounding box at a given zoom level.
   */
  static tilesForBounds(
    bounds: [number, number, number, number],
    zoom: number,
  ): TileCoordinate[] {
    const [west, south, east, north] = bounds;
    const topLeft = this.coordToTile(west, north, zoom);
    const bottomRight = this.coordToTile(east, south, zoom);

    const tiles: TileCoordinate[] = [];
    for (let x = topLeft.x; x <= bottomRight.x; x++) {
      for (let y = topLeft.y; y <= bottomRight.y; y++) {
        tiles.push({ z: zoom, x, y });
      }
    }
    return tiles;
  }
}
