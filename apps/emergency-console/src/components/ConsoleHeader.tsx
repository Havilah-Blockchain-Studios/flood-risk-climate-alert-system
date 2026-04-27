// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { format } from "date-fns";
import { useState, useEffect } from "react";

export function ConsoleHeader() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-surface-card border-b border-slate-700 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-bold text-sm">
          EC
        </div>
        <div>
          <div className="font-semibold text-slate-100 text-sm">Emergency Response Console</div>
          <div className="text-xs text-slate-500">Lagos Flood Operations — LASEMA</div>
        </div>
      </div>

      <div className="flex items-center gap-6 text-xs text-slate-400">
        {/* Live clock */}
        <div className="font-mono">
          {format(now, "dd MMM yyyy HH:mm:ss")} WAT
        </div>

        {/* Connection status */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-severity-low animate-pulse" />
          <span>Connected</span>
        </div>

        {/* Links to other apps */}
        <a href="http://localhost:3000" className="hover:text-slate-200 transition-colors">
          3D Viewer
        </a>
        <a href="http://localhost:3003" className="hover:text-slate-200 transition-colors">
          Public Portal
        </a>
      </div>
    </header>
  );
}
