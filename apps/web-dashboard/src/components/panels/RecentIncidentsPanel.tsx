// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useFloodStore } from "@/store/floodStore";
import { formatDistanceToNow } from "date-fns";
import { clsx } from "clsx";

const SEVERITY_STYLES = {
  low: "bg-risk-low/20 text-risk-low border-risk-low/30",
  medium: "bg-risk-medium/20 text-risk-medium border-risk-medium/30",
  high: "bg-risk-high/20 text-risk-high border-risk-high/30",
  critical: "bg-risk-extreme/20 text-risk-extreme border-risk-extreme/30",
};

export function RecentIncidentsPanel() {
  const { incidents } = useFloodStore();

  if (incidents.length === 0) {
    return (
      <div className="p-4 text-sm text-slate-500 text-center pt-12">
        No incidents reported
      </div>
    );
  }

  return (
    <div className="p-4 space-y-3">
      <div className="text-xs text-slate-500 uppercase tracking-wider">
        Recent Flood Incidents ({incidents.length})
      </div>
      {incidents.map((incident) => (
        <div
          key={incident.id}
          className={clsx(
            "rounded-lg border p-3 text-sm",
            SEVERITY_STYLES[incident.severity as keyof typeof SEVERITY_STYLES],
          )}
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <span className="font-medium">{incident.title}</span>
            <span className="text-xs opacity-70 flex-shrink-0">
              {formatDistanceToNow(new Date(incident.reportedAt), { addSuffix: true })}
            </span>
          </div>
          <div className="text-xs opacity-80">{incident.location}</div>
          {incident.description && (
            <div className="text-xs mt-1 opacity-70 line-clamp-2">{incident.description}</div>
          )}
        </div>
      ))}
    </div>
  );
}
