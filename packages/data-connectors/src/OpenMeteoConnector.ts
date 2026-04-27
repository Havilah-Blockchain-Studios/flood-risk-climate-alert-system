// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { DataConnectorConfig, WeatherObservation, RainfallForecast } from "./types";

/**
 * Open-Meteo connector — free, open-source weather API, no key required.
 * Docs: https://open-meteo.com/en/docs
 */
export class OpenMeteoConnector {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;

  constructor(config: DataConnectorConfig = {}) {
    this.baseUrl = config.baseUrl ?? "https://api.open-meteo.com/v1";
    this.timeoutMs = config.timeoutMs ?? 10_000;
  }

  async getCurrentConditions(lat: number, lon: number): Promise<WeatherObservation> {
    const url =
      `${this.baseUrl}/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,wind_direction_10m,surface_pressure` +
      `&timezone=Africa%2FLagos`;

    const data = await this.fetch(url);
    const c = data.current as Record<string, number>;

    return {
      timestamp: new Date(data.current_units?.time ?? Date.now()),
      temperatureCelsius: c["temperature_2m"] ?? 0,
      relativeHumidityPct: c["relative_humidity_2m"] ?? 0,
      precipitationMm: c["precipitation"] ?? 0,
      windSpeedKmh: c["wind_speed_10m"] ?? 0,
      windDirectionDeg: c["wind_direction_10m"] ?? 0,
      pressureHpa: c["surface_pressure"],
    };
  }

  async getRainfallForecast(lat: number, lon: number, forecastDays = 3): Promise<RainfallForecast[]> {
    const url =
      `${this.baseUrl}/forecast?latitude=${lat}&longitude=${lon}` +
      `&hourly=precipitation,precipitation_probability` +
      `&forecast_days=${forecastDays}&timezone=Africa%2FLagos`;

    const data = await this.fetch(url);
    const times: string[] = data.hourly.time;
    const precip: number[] = data.hourly.precipitation;
    const prob: number[] = data.hourly.precipitation_probability;

    return times.map((t, i) => ({
      timestamp: new Date(t),
      precipitationMm: precip[i] ?? 0,
      precipitationProbabilityPct: prob[i] ?? 0,
      hourOffset: i,
    }));
  }

  private async fetch(url: string): Promise<any> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const res = await globalThis.fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`Open-Meteo fetch failed: ${res.status}`);
      return res.json();
    } finally {
      clearTimeout(timer);
    }
  }
}
