// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { clsx } from "clsx";

const NEIGHBORHOODS = [
  { name: "Victoria Island", lga: "Eti-Osa", risk: "high", score: 78, tips: "Coastal flooding, plan evacuation route" },
  { name: "Lekki Phase 1", lga: "Eti-Osa", risk: "extreme", score: 91, tips: "Low elevation, frequent inundation" },
  { name: "Surulere", lga: "Surulere", risk: "medium", score: 42, tips: "Drainage overflow after heavy rain" },
  { name: "Ikeja", lga: "Ikeja", risk: "low", score: 18, tips: "Relatively elevated terrain" },
  { name: "Badagry", lga: "Badagry", risk: "high", score: 65, tips: "Lagoon flooding risk" },
  { name: "Ikorodu", lga: "Ikorodu", risk: "medium", score: 38, tips: "Seasonal river flooding" },
  { name: "Apapa", lga: "Apapa", risk: "high", score: 70, tips: "Port industrial flooding zones" },
  { name: "Mushin", lga: "Mushin", risk: "medium", score: 45, tips: "Drainage system stress" },
] as const;

type RiskLevel = "low" | "medium" | "high" | "extreme";

const RISK_BADGE: Record<RiskLevel, string> = {
  low: "bg-green-100 text-green-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-red-100 text-red-700",
  extreme: "bg-purple-100 text-purple-700",
};

const RISK_BORDER: Record<RiskLevel, string> = {
  low: "border-l-green-500",
  medium: "border-l-amber-500",
  high: "border-l-red-500",
  extreme: "border-l-purple-500",
};

export function NeighborhoodRiskSection() {
  return (
    <section id="neighborhoods" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Neighborhood Risk Awareness</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Understand the flood risk profile of key Lagos neighborhoods. Each score is derived from
            elevation data, drainage capacity, and historical flood records.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NEIGHBORHOODS.map(({ name, lga, risk, score, tips }) => (
            <div
              key={name}
              className={clsx(
                "border border-gray-200 border-l-4 rounded-xl p-4 hover:shadow-md transition-shadow bg-white",
                RISK_BORDER[risk as RiskLevel],
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold text-gray-900">{name}</div>
                  <div className="text-xs text-gray-500">LGA: {lga}</div>
                </div>
                <span
                  className={clsx(
                    "text-xs font-semibold px-2 py-0.5 rounded-full uppercase",
                    RISK_BADGE[risk as RiskLevel],
                  )}
                >
                  {risk}
                </span>
              </div>

              {/* Score bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Flood probability</span>
                  <span className="font-medium">{score}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={clsx(
                      "h-full rounded-full",
                      risk === "extreme" ? "bg-purple-500" :
                      risk === "high" ? "bg-red-500" :
                      risk === "medium" ? "bg-amber-500" : "bg-green-500"
                    )}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-gray-600">{tips}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
