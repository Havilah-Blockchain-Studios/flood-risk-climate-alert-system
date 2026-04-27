// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { AlertBroadcaster } from "./AlertBroadcaster";

interface HourlyForecast {
  time: string[];
  precipitation: number[];
  precipitation_probability: number[];
}

const CITIES = [
  { id: "lagos", name: "Lagos", lat: 6.5244, lon: 3.3792 },
  { id: "abuja", name: "Abuja", lat: 9.0765, lon: 7.4898 },
] as const;

// Thresholds for issuing alerts
const RAINFALL_WARNING_MM = 30;
const RAINFALL_CRITICAL_MM = 60;

/**
 * WeatherPoller fetches rainfall forecasts from Open-Meteo on a regular interval
 * and broadcasts alerts when dangerous thresholds are predicted.
 */
export class WeatherPoller {
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private readonly broadcaster: AlertBroadcaster;
  private readonly intervalMs: number;

  constructor(broadcaster: AlertBroadcaster, intervalMs: number = 120_000) {
    this.broadcaster = broadcaster;
    this.intervalMs = intervalMs;
  }

  start() {
    // Poll immediately, then on schedule
    void this.poll();
    this.intervalId = setInterval(() => void this.poll(), this.intervalMs);
    console.log(`[weather-poller] Polling every ${this.intervalMs / 1000}s`);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private async poll() {
    for (const city of CITIES) {
      try {
        const url =
          `https://api.open-meteo.com/v1/forecast` +
          `?latitude=${city.lat}&longitude=${city.lon}` +
          `&hourly=precipitation,precipitation_probability` +
          `&forecast_days=1&timezone=Africa%2FLagos`;

        const res = await fetch(url);
        if (!res.ok) continue;

        const data = (await res.json()) as { hourly: HourlyForecast };
        const { precipitation, precipitation_probability } = data.hourly;

        for (let i = 0; i < Math.min(precipitation.length, 12); i++) {
          const mm = precipitation[i] ?? 0;
          const prob = precipitation_probability[i] ?? 0;

          if (mm >= RAINFALL_CRITICAL_MM && prob >= 60) {
            this.broadcaster.broadcastWeatherWarning({
              city: city.name,
              precipitationMm: mm,
              precipitationProbabilityPct: prob,
              forecastHour: i,
              threshold: RAINFALL_CRITICAL_MM,
            });

            this.broadcaster.broadcastAlert({
              id: `weather-${city.id}-${Date.now()}`,
              level: "extreme",
              message: `CRITICAL: ${mm}mm rainfall forecast in ${city.name} within ${i}h. Immediate flood risk. Evacuate low-lying areas.`,
              issuedAt: new Date().toISOString(),
              expiresAt: new Date(Date.now() + 6 * 3600 * 1000).toISOString(),
              city: city.id,
            });
            break;
          } else if (mm >= RAINFALL_WARNING_MM && prob >= 50) {
            this.broadcaster.broadcastAlert({
              id: `weather-${city.id}-${Date.now()}`,
              level: "high",
              message: `WARNING: ${mm}mm rainfall expected in ${city.name} in ~${i}h. Flood risk elevated.`,
              issuedAt: new Date().toISOString(),
              expiresAt: new Date(Date.now() + 4 * 3600 * 1000).toISOString(),
              city: city.id,
            });
            break;
          }
        }
      } catch (err) {
        console.error(`[weather-poller] Error polling ${city.name}:`, err);
      }
    }
  }
}
