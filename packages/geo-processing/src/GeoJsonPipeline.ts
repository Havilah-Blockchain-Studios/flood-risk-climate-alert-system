// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { GeoJsonFeatureCollection, GeoJsonFeature, GeoJsonGeometry } from "./types";

/**
 * GeoJsonPipeline provides transformation utilities for geospatial data
 * used throughout the flood risk platform.
 */
export class GeoJsonPipeline {
  /**
   * Filter features by a bounding box [west, south, east, north].
   */
  static filterByBounds(
    collection: GeoJsonFeatureCollection,
    bounds: [number, number, number, number],
  ): GeoJsonFeatureCollection {
    const [west, south, east, north] = bounds;

    const filtered = collection.features.filter((feature) => {
      const coords = GeoJsonPipeline.extractCoordinates(feature.geometry);
      return coords.some(
        ([lon, lat]) => lon >= west && lon <= east && lat >= south && lat <= north,
      );
    });

    return { type: "FeatureCollection", features: filtered, bbox: bounds };
  }

  /**
   * Merge two GeoJSON feature collections, deduplicating by feature id.
   */
  static merge(
    a: GeoJsonFeatureCollection,
    b: GeoJsonFeatureCollection,
  ): GeoJsonFeatureCollection {
    const seen = new Set(a.features.map((f) => f.id));
    const unique = b.features.filter((f) => !seen.has(f.id));
    return { type: "FeatureCollection", features: [...a.features, ...unique] };
  }

  /**
   * Add or overwrite a property on all features.
   */
  static addProperty(
    collection: GeoJsonFeatureCollection,
    key: string,
    value: (feature: GeoJsonFeature) => unknown,
  ): GeoJsonFeatureCollection {
    return {
      ...collection,
      features: collection.features.map((f) => ({
        ...f,
        properties: { ...f.properties, [key]: value(f) },
      })),
    };
  }

  /**
   * Compute a rough bounding box for the entire collection.
   */
  static computeBbox(collection: GeoJsonFeatureCollection): [number, number, number, number] {
    let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity;

    for (const feature of collection.features) {
      for (const [lon, lat] of GeoJsonPipeline.extractCoordinates(feature.geometry)) {
        if (lon < minLon) minLon = lon;
        if (lat < minLat) minLat = lat;
        if (lon > maxLon) maxLon = lon;
        if (lat > maxLat) maxLat = lat;
      }
    }

    return [minLon, minLat, maxLon, maxLat];
  }

  private static extractCoordinates(geometry: GeoJsonGeometry): Array<[number, number]> {
    switch (geometry.type) {
      case "Point":
        return [geometry.coordinates];
      case "LineString":
        return geometry.coordinates;
      case "Polygon":
        return geometry.coordinates.flat();
      case "MultiPolygon":
        return geometry.coordinates.flat(2);
      default:
        return [];
    }
  }
}
