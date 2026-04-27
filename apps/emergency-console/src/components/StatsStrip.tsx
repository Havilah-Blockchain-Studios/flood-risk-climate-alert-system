// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

const STATS = [
  { label: "Active Incidents", value: "14", trend: "+3 in last hour", color: "text-red-400" },
  { label: "People Displaced", value: "2,847", trend: "Across 6 zones", color: "text-amber-400" },
  { label: "Shelters Active", value: "8", trend: "4,200 capacity", color: "text-green-400" },
  { label: "Rescue Teams", value: "23", trend: "17 deployed", color: "text-blue-400" },
  { label: "Roads Blocked", value: "31", trend: "12 major routes", color: "text-orange-400" },
  { label: "Alert Level", value: "HIGH", trend: "Upgraded 2h ago", color: "text-red-500" },
] as const;

export function StatsStrip() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {STATS.map(({ label, value, trend, color }) => (
        <div key={label} className="stat-card">
          <div className="text-xs text-slate-500 mb-1">{label}</div>
          <div className={`text-2xl font-bold ${color}`}>{value}</div>
          <div className="text-xs text-slate-600 mt-1">{trend}</div>
        </div>
      ))}
    </div>
  );
}
