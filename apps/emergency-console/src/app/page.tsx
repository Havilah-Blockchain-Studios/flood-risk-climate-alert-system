// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { ConsoleHeader } from "@/components/ConsoleHeader";
import { StatsStrip } from "@/components/StatsStrip";
import { IncidentTable } from "@/components/IncidentTable";
import { ShelterMap } from "@/components/ShelterMap";
import { ResourcePanel } from "@/components/ResourcePanel";
import { AlertFeed } from "@/components/AlertFeed";

export default function EmergencyConsolePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <ConsoleHeader />

      <div className="flex-1 p-4 space-y-4 max-w-[1600px] mx-auto w-full">
        <StatsStrip />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left: incident table + alert feed */}
          <div className="lg:col-span-2 space-y-4">
            <IncidentTable />
            <AlertFeed />
          </div>

          {/* Right: shelter map + resources */}
          <div className="space-y-4">
            <ShelterMap />
            <ResourcePanel />
          </div>
        </div>
      </div>
    </div>
  );
}
