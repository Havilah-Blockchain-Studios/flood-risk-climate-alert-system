// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useState } from "react";
import { useFloodStore } from "@/store/floodStore";

export function AlertBanner() {
  const { activeAlerts } = useFloodStore();
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const visibleAlerts = activeAlerts.filter((a) => !dismissed.has(a.id));

  if (visibleAlerts.length === 0) return null;

  const topAlert = visibleAlerts[0]!;

  return (
    <div className="absolute top-12 left-0 right-0 z-20 px-4 pt-2">
      <div className="bg-risk-high/90 border border-risk-high rounded-lg px-4 py-2.5 flex items-center gap-3 shadow-lg backdrop-blur-sm">
        <span className="w-2 h-2 rounded-full bg-white animate-pulse flex-shrink-0" />
        <div className="flex-1 text-sm text-white">
          <span className="font-bold mr-2">{topAlert.level.toUpperCase()} ALERT:</span>
          {topAlert.message}
        </div>
        {visibleAlerts.length > 1 && (
          <span className="text-xs text-red-200 flex-shrink-0">
            +{visibleAlerts.length - 1} more
          </span>
        )}
        <button
          onClick={() => setDismissed((prev) => new Set([...prev, topAlert.id]))}
          className="text-red-200 hover:text-white transition-colors text-lg leading-none flex-shrink-0"
          aria-label="Dismiss alert"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
