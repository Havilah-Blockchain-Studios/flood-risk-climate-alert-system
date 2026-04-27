// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

export interface FloodSimulationOptions {
  /** Water level above sea level in metres */
  waterLevelMeters: number;
  /** Bounding box of simulation area [west, south, east, north] in degrees */
  bounds: [number, number, number, number];
  /** RGBA water color (0-1 range) */
  waterColor?: { r: number; g: number; b: number; a: number };
  /** Number of timesteps for animation */
  timesteps?: number;
  /** Seconds between animation frames */
  frameDuration?: number;
}

export interface WaterLevel {
  elevation: number;
  timestamp: Date;
  riseRateMetersPerHour: number;
}

export interface TerrainProfile {
  /** Elevation samples along a transect */
  samples: Array<{ lon: number; lat: number; elevation: number }>;
  minElevation: number;
  maxElevation: number;
}

export interface DrainageFeature {
  id: string;
  type: "canal" | "drain" | "river" | "culvert";
  coordinates: Array<[number, number]>;
  capacity?: number;
  currentFlow?: number;
  isOverflowing?: boolean;
}

export interface RiskZone {
  id: string;
  name: string;
  riskLevel: "low" | "medium" | "high" | "extreme";
  polygon: Array<[number, number]>;
  populationAffected?: number;
  floodProbability: number;
}
