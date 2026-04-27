// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

const RESOURCES = [
  { type: "Rescue Boats", total: 35, deployed: 22 },
  { type: "Life Jackets", total: 500, deployed: 312 },
  { type: "Water Pumps", total: 40, deployed: 28 },
  { type: "Emergency Kits", total: 800, deployed: 540 },
  { type: "Medical Teams", total: 12, deployed: 9 },
  { type: "Relief Trucks", total: 18, deployed: 14 },
] as const;

export function ResourcePanel() {
  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-700">
        <span className="text-sm font-semibold text-slate-200">Resource Allocation</span>
      </div>
      <div className="p-3 space-y-2">
        {RESOURCES.map(({ type, total, deployed }) => {
          const pct = Math.round((deployed / total) * 100);
          return (
            <div key={type} className="flex items-center gap-3">
              <span className="text-xs text-slate-400 w-32 flex-shrink-0">{type}</span>
              <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs text-slate-500 w-16 text-right flex-shrink-0">
                {deployed}/{total}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
