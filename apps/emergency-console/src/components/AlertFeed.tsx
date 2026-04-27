// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { clsx } from "clsx";

interface FeedItem {
  id: string;
  type: "alert" | "update" | "resolved";
  message: string;
  timestamp: Date;
  source: string;
}

const INITIAL_FEED: FeedItem[] = [
  { id: "f1", type: "alert", message: "Flood water rising on Carter Bridge — impassable. Divert via Third Mainland.", timestamp: new Date(Date.now() - 5 * 60000), source: "LASEMA Control" },
  { id: "f2", type: "update", message: "Team Bravo deployed to Alapere with 2 rescue boats and medical kit.", timestamp: new Date(Date.now() - 12 * 60000), source: "Dispatch" },
  { id: "f3", type: "alert", message: "Rainfall forecast: additional 45mm expected in next 6 hours. All teams on standby.", timestamp: new Date(Date.now() - 22 * 60000), source: "Met Office" },
  { id: "f4", type: "update", message: "National Stadium shelter at 62% capacity. Additional cots being arranged.", timestamp: new Date(Date.now() - 40 * 60000), source: "Shelter Coord" },
  { id: "f5", type: "resolved", message: "Apapa-Oshodi Expressway blockage cleared. Traffic flow restored.", timestamp: new Date(Date.now() - 70 * 60000), source: "Traffic Unit" },
  { id: "f6", type: "alert", message: "Power outage reported in Surulere. BEDC notified. Generator fuel dispatched to shelter.", timestamp: new Date(Date.now() - 2 * 3600000), source: "Utility Coord" },
];

const ITEM_STYLES: Record<FeedItem["type"], string> = {
  alert: "border-l-severity-high text-severity-high",
  update: "border-l-blue-500 text-blue-400",
  resolved: "border-l-severity-low text-severity-low",
};

export function AlertFeed() {
  const [feed, setFeed] = useState<FeedItem[]>(INITIAL_FEED);

  // Simulate incoming feed items from WebSocket
  useEffect(() => {
    const alertsUrl = process.env["NEXT_PUBLIC_ALERTS_WS_URL"];
    if (!alertsUrl) return;

    const ws = new WebSocket(alertsUrl);

    ws.onmessage = (event: MessageEvent) => {
      try {
        const msg = JSON.parse(event.data as string) as { type: string; payload: { message?: string; title?: string } };
        if (msg.type === "alert" || msg.type === "update") {
          const newItem: FeedItem = {
            id: `ws-${Date.now()}`,
            type: msg.type === "alert" ? "alert" : "update",
            message: msg.payload.message ?? msg.payload.title ?? "New event",
            timestamp: new Date(),
            source: "Real-time",
          };
          setFeed((prev) => [newItem, ...prev].slice(0, 50));
        }
      } catch {
        // ignore
      }
    };

    return () => ws.close();
  }, []);

  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-200">Operations Feed</span>
        <div className="flex items-center gap-2 text-xs text-green-400">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Live
        </div>
      </div>
      <div className="max-h-64 overflow-y-auto">
        {feed.map((item) => (
          <div
            key={item.id}
            className={clsx(
              "px-4 py-3 border-b border-slate-800 border-l-2",
              ITEM_STYLES[item.type],
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm text-slate-300 flex-1">{item.message}</p>
              <span className="text-xs text-slate-600 flex-shrink-0">
                {formatDistanceToNow(item.timestamp, { addSuffix: true })}
              </span>
            </div>
            <div className="text-xs text-slate-600 mt-0.5">{item.source}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
