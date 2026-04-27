// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

const SHELTERS = [
  { name: "Lagos Island General Hospital", capacity: 500, occupied: 340, status: "active" },
  { name: "National Stadium Surulere", capacity: 2000, occupied: 1240, status: "active" },
  { name: "Ikeja Community Centre", capacity: 300, occupied: 89, status: "active" },
  { name: "VI Secondary School", capacity: 400, occupied: 400, status: "full" },
  { name: "Lekki Leisure Lake Area", capacity: 600, occupied: 510, status: "active" },
] as const;

export function ShelterMap() {
  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-700">
        <span className="text-sm font-semibold text-slate-200">Emergency Shelters</span>
      </div>
      <div className="p-3 space-y-2">
        {SHELTERS.map(({ name, capacity, occupied, status }) => {
          const pct = Math.round((occupied / capacity) * 100);
          const isFull = status === "full";
          return (
            <div key={name} className="bg-surface-elevated rounded-lg p-3">
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-sm text-slate-200 font-medium leading-tight">{name}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded flex-shrink-0 font-medium ${
                    isFull
                      ? "bg-severity-high/20 text-severity-high"
                      : "bg-severity-low/20 text-severity-low"
                  }`}
                >
                  {isFull ? "FULL" : "OPEN"}
                </span>
              </div>
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden mb-1">
                <div
                  className={`h-full rounded-full ${isFull ? "bg-severity-high" : "bg-severity-low"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="text-xs text-slate-500">
                {occupied.toLocaleString()} / {capacity.toLocaleString()} &nbsp;({pct}% capacity)
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
