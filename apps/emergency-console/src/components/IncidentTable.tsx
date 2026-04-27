// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { clsx } from "clsx";

type Severity = "low" | "medium" | "high" | "critical";
type Status = "open" | "responding" | "resolved";

interface Incident {
  id: string;
  title: string;
  location: string;
  severity: Severity;
  status: Status;
  reportedAt: Date;
  assignedTeam?: string;
  affected?: number;
}

const MOCK_INCIDENTS: Incident[] = [
  { id: "INC-001", title: "Major road flood", location: "Ozumba Mbadiwe, VI", severity: "critical", status: "responding", reportedAt: new Date(Date.now() - 25 * 60000), assignedTeam: "Team Alpha", affected: 400 },
  { id: "INC-002", title: "Drainage collapse", location: "Jakande Estate, Lekki", severity: "high", status: "open", reportedAt: new Date(Date.now() - 55 * 60000), affected: 120 },
  { id: "INC-003", title: "Residential flooding", location: "Alapere, Ketu", severity: "critical", status: "responding", reportedAt: new Date(Date.now() - 3 * 3600000), assignedTeam: "Team Bravo", affected: 850 },
  { id: "INC-004", title: "Bridge partially submerged", location: "Carter Bridge, Lagos Island", severity: "high", status: "open", reportedAt: new Date(Date.now() - 90 * 60000), affected: 2000 },
  { id: "INC-005", title: "Market stalls flooded", location: "Balogun Market, Lagos Island", severity: "medium", status: "responding", reportedAt: new Date(Date.now() - 4 * 3600000), assignedTeam: "Team Charlie" },
  { id: "INC-006", title: "Power outage from flooding", location: "Surulere", severity: "medium", status: "open", reportedAt: new Date(Date.now() - 2 * 3600000), affected: 5000 },
  { id: "INC-007", title: "Informal settlement evacuation", location: "Makoko", severity: "critical", status: "responding", reportedAt: new Date(Date.now() - 6 * 3600000), assignedTeam: "Team Delta", affected: 1200 },
  { id: "INC-008", title: "Blocked evacuation route", location: "Apapa-Oshodi Expressway", severity: "high", status: "resolved", reportedAt: new Date(Date.now() - 8 * 3600000) },
];

const SEVERITY_BADGE: Record<Severity, string> = {
  low: "bg-severity-low/20 text-severity-low",
  medium: "bg-severity-medium/20 text-severity-medium",
  high: "bg-severity-high/20 text-severity-high",
  critical: "bg-severity-critical/20 text-severity-critical",
};

const STATUS_BADGE: Record<Status, string> = {
  open: "bg-slate-700 text-slate-300",
  responding: "bg-amber-900/40 text-amber-400",
  resolved: "bg-green-900/40 text-green-400",
};

export function IncidentTable() {
  const [filter, setFilter] = useState<Severity | "all">("all");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");

  const filtered = MOCK_INCIDENTS.filter((inc) => {
    const severityMatch = filter === "all" || inc.severity === filter;
    const statusMatch = statusFilter === "all" || inc.status === statusFilter;
    return severityMatch && statusMatch;
  });

  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between gap-4 flex-wrap">
        <span className="text-sm font-semibold text-slate-200">
          Incidents ({filtered.length})
        </span>

        <div className="flex gap-2 flex-wrap">
          {(["all", "critical", "high", "medium", "low"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={clsx(
                "px-2 py-1 rounded text-xs font-medium capitalize transition-colors",
                filter === s ? "bg-slate-600 text-white" : "text-slate-500 hover:text-slate-300",
              )}
            >
              {s}
            </button>
          ))}

          <div className="w-px bg-slate-700" />

          {(["all", "open", "responding", "resolved"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={clsx(
                "px-2 py-1 rounded text-xs font-medium capitalize transition-colors",
                statusFilter === s ? "bg-slate-600 text-white" : "text-slate-500 hover:text-slate-300",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700 text-xs text-slate-500 text-left">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Incident</th>
              <th className="px-4 py-2">Location</th>
              <th className="px-4 py-2">Severity</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Team</th>
              <th className="px-4 py-2">Reported</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inc) => (
              <tr
                key={inc.id}
                className="border-b border-slate-800 hover:bg-surface-elevated transition-colors"
              >
                <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{inc.id}</td>
                <td className="px-4 py-2.5">
                  <div className="text-slate-200 font-medium">{inc.title}</div>
                  {inc.affected && (
                    <div className="text-xs text-slate-500">{inc.affected.toLocaleString()} affected</div>
                  )}
                </td>
                <td className="px-4 py-2.5 text-slate-400 text-xs">{inc.location}</td>
                <td className="px-4 py-2.5">
                  <span className={clsx("text-xs px-2 py-0.5 rounded-full font-medium capitalize", SEVERITY_BADGE[inc.severity])}>
                    {inc.severity}
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <span className={clsx("text-xs px-2 py-0.5 rounded-full font-medium capitalize", STATUS_BADGE[inc.status])}>
                    {inc.status}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-xs text-slate-500">{inc.assignedTeam ?? "—"}</td>
                <td className="px-4 py-2.5 text-xs text-slate-500">
                  {formatDistanceToNow(inc.reportedAt, { addSuffix: true })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
