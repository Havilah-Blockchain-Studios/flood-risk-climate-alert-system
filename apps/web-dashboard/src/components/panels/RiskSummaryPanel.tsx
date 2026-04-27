// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useFloodStore } from "@/store/floodStore";
import { clsx } from "clsx";

const RISK_ZONES = [
  { zone: "Victoria Island", risk: "high", population: "245,000", floodProb: 78 },
  { zone: "Lekki Phase 1", risk: "extreme", population: "180,000", floodProb: 91 },
  { zone: "Surulere", risk: "medium", population: "520,000", floodProb: 42 },
  { zone: "Ikeja", risk: "low", population: "680,000", floodProb: 18 },
  { zone: "Badagry", risk: "high", population: "95,000", floodProb: 65 },
  { zone: "Ikorodu", risk: "medium", population: "430,000", floodProb: 38 },
] as const;

type RiskLevel = "low" | "medium" | "high" | "extreme";

const RISK_COLORS: Record<RiskLevel, string> = {
  low: "text-risk-low",
  medium: "text-risk-medium",
  high: "text-risk-high",
  extreme: "text-risk-extreme",
};

const RISK_BAR_COLORS: Record<RiskLevel, string> = {
  low: "bg-risk-low",
  medium: "bg-risk-medium",
  high: "bg-risk-high",
  extreme: "bg-risk-extreme",
};

export function RiskSummaryPanel() {
  const { waterLevelMeters } = useFloodStore();

  return (
    <div className="p-4 space-y-4">
      {/* Overall risk card */}
      <div className="rounded-lg bg-risk-high/10 border border-risk-high/30 p-3">
        <div className="text-xs text-slate-500 mb-1">Current Risk Level</div>
        <div className="text-xl font-bold text-risk-high">HIGH RISK</div>
        <div className="text-xs text-slate-400 mt-1">
          Water sim: +{waterLevelMeters.toFixed(1)}m above baseline
        </div>
      </div>

      {/* Zone list */}
      <div>
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Zone Risk Index</div>
        <div className="space-y-2">
          {RISK_ZONES.map(({ zone, risk, population, floodProb }) => (
            <div key={zone} className="rounded-lg bg-surface-elevated p-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-slate-200 font-medium">{zone}</span>
                <span className={clsx("text-xs font-semibold uppercase", RISK_COLORS[risk as RiskLevel])}>
                  {risk}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={clsx("h-full rounded-full transition-all duration-500", RISK_BAR_COLORS[risk as RiskLevel])}
                  style={{ width: `${floodProb}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>Pop: {population}</span>
                <span>{floodProb}% flood prob.</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
