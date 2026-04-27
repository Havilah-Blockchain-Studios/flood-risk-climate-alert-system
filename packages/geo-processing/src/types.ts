// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

export type GeoJsonGeometry =
  | { type: "Point"; coordinates: [number, number] }
  | { type: "LineString"; coordinates: Array<[number, number]> }
  | { type: "Polygon"; coordinates: Array<Array<[number, number]>> }
  | { type: "MultiPolygon"; coordinates: Array<Array<Array<[number, number]>>> };

export interface GeoJsonFeature {
  type: "Feature";
  id?: string | number;
  geometry: GeoJsonGeometry;
  properties: Record<string, unknown>;
}

export interface GeoJsonFeatureCollection {
  type: "FeatureCollection";
  features: GeoJsonFeature[];
  bbox?: [number, number, number, number];
}

export interface FloodRiskResult {
  zoneId: string;
  riskLevel: "low" | "medium" | "high" | "extreme";
  floodProbability: number;
  expectedWaterDepthM: number;
  affectedAreaKm2: number;
  vulnerablePopulation: number;
}

export interface TileCoordinate {
  z: number;
  x: number;
  y: number;
}
