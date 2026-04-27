// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useState } from "react";
import { RiskSummaryPanel } from "@/components/panels/RiskSummaryPanel";
import { WeatherPanel } from "@/components/panels/WeatherPanel";
import { RecentIncidentsPanel } from "@/components/panels/RecentIncidentsPanel";

type Tab = "risk" | "weather" | "incidents";

export function Sidebar() {
  const [activeTab, setActiveTab] = useState<Tab>("risk");

  return (
    <aside className="w-72 bg-surface-card border-r border-slate-700 flex flex-col overflow-hidden flex-shrink-0">
      {/* Tabs */}
      <div className="flex border-b border-slate-700">
        {(["risk", "weather", "incidents"] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-xs font-medium capitalize transition-colors ${
              activeTab === tab
                ? "text-flood-300 border-b-2 border-flood-500 bg-flood-950/30"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "risk" && <RiskSummaryPanel />}
        {activeTab === "weather" && <WeatherPanel />}
        {activeTab === "incidents" && <RecentIncidentsPanel />}
      </div>
    </aside>
  );
}
