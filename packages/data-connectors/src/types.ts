// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

export interface DataConnectorConfig {
  /** Base URL override (for proxying through backend) */
  baseUrl?: string;
  /** API key if required */
  apiKey?: string;
  /** Fetch timeout in milliseconds */
  timeoutMs?: number;
}

export interface WeatherObservation {
  timestamp: Date;
  temperatureCelsius: number;
  relativeHumidityPct: number;
  precipitationMm: number;
  windSpeedKmh: number;
  windDirectionDeg: number;
  pressureHpa?: number;
}

export interface RainfallForecast {
  timestamp: Date;
  precipitationMm: number;
  precipitationProbabilityPct: number;
  hourOffset: number;
}

export interface OsmDrainageFeature {
  id: string;
  type: "drain" | "canal" | "ditch" | "stream" | "river";
  tags: Record<string, string>;
  coordinates: Array<[number, number]>;
}

export interface ElevationTile {
  bounds: [number, number, number, number];
  widthPx: number;
  heightPx: number;
  /** Elevation values in meters, row-major order */
  elevations: Float32Array;
  noDataValue: number;
}

export interface CrowdReport {
  id: string;
  reportedAt: Date;
  coordinates: [number, number];
  type: "road_flooded" | "building_flooded" | "drainage_blocked" | "person_trapped" | "other";
  severity: "low" | "medium" | "high" | "critical";
  description: string;
  verified: boolean;
  source: "mobile_app" | "twitter" | "whatsapp" | "call_center";
}
