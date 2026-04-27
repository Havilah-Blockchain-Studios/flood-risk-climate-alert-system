// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useWeatherData } from "@/hooks/useWeatherData";

export function WeatherPanel() {
  const { data, isLoading, error } = useWeatherData();

  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-14 rounded-lg bg-surface-elevated animate-pulse" />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-4 text-sm text-slate-500">
        Unable to load weather data. Retrying...
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      {/* Current conditions */}
      <div className="rounded-lg bg-surface-elevated p-3">
        <div className="text-xs text-slate-500 mb-2">Current Conditions — Lagos</div>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Temperature" value={`${data.temperature}°C`} />
          <Stat label="Humidity" value={`${data.humidity}%`} />
          <Stat label="Rainfall" value={`${data.rainfall}mm`} accent />
          <Stat label="Wind" value={`${data.windSpeed}km/h`} />
        </div>
      </div>

      {/* 72h forecast */}
      <div>
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">72-Hour Rainfall Forecast</div>
        <div className="space-y-1">
          {data.forecast.map(({ label, mm, probability }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-xs text-slate-500 w-12 flex-shrink-0">{label}</span>
              <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-flood-500 rounded-full"
                  style={{ width: `${Math.min((mm / 50) * 100, 100)}%` }}
                />
              </div>
              <span className="text-xs text-flood-400 w-12 text-right flex-shrink-0">{mm}mm</span>
              <span className="text-xs text-slate-600 w-8 text-right">{probability}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-xs text-slate-500">{label}</div>
      <div className={`text-base font-semibold ${accent ? "text-flood-400" : "text-slate-200"}`}>
        {value}
      </div>
    </div>
  );
}
