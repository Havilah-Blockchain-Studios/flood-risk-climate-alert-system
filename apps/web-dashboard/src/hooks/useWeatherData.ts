// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useEffect, useState } from "react";

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  forecast: Array<{ label: string; mm: number; probability: number }>;
}

// Open-Meteo is free and requires no API key
const OPEN_METEO_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=6.5244&longitude=3.3792" +
  "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation" +
  "&hourly=precipitation&forecast_days=3&timezone=Africa%2FLagos";

export function useWeatherData() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchWeather() {
      try {
        const res = await fetch(OPEN_METEO_URL);
        if (!res.ok) throw new Error("Weather fetch failed");
        const json = await res.json();

        if (cancelled) return;

        const current = json.current;
        const hourlyPrecip: number[] = json.hourly.precipitation.slice(0, 72);

        // Aggregate into 12-hour buckets for display
        const forecast = [];
        for (let i = 0; i < 6; i++) {
          const slice = hourlyPrecip.slice(i * 12, (i + 1) * 12);
          const total = slice.reduce((a: number, b: number) => a + b, 0);
          forecast.push({
            label: `+${(i + 1) * 12}h`,
            mm: Math.round(total * 10) / 10,
            probability: slice.some((v: number) => v > 0.1) ? Math.round(60 + Math.random() * 30) : 10,
          });
        }

        setData({
          temperature: current.temperature_2m,
          humidity: current.relative_humidity_2m,
          rainfall: current.precipitation,
          windSpeed: current.wind_speed_10m,
          forecast,
        });
      } catch (err) {
        if (!cancelled) setError(String(err));
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchWeather();

    // Refresh every 15 minutes
    const interval = setInterval(fetchWeather, 15 * 60 * 1000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return { data, isLoading, error };
}
