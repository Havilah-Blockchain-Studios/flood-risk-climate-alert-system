// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useEffect } from "react";
import type { Viewer } from "cesium";
import { useFloodStore } from "@/store/floodStore";
import type { FloodAlert, FloodIncident } from "@/store/floodStore";

export function useRealTimeAlerts(viewer: Viewer | null) {
  const { addAlert, addIncident } = useFloodStore();

  useEffect(() => {
    const alertsUrl = process.env["NEXT_PUBLIC_ALERTS_WS_URL"];
    if (!alertsUrl) return;

    const ws = new WebSocket(alertsUrl);

    ws.onmessage = (event: MessageEvent) => {
      try {
        const msg = JSON.parse(event.data as string) as
          | { type: "alert"; payload: FloodAlert }
          | { type: "incident"; payload: FloodIncident };

        if (msg.type === "alert") {
          addAlert(msg.payload);
        } else if (msg.type === "incident") {
          addIncident(msg.payload);

          // Pin incident on map
          if (viewer && !viewer.isDestroyed() && msg.payload.coordinates) {
            const Cesium = (window as any).Cesium;
            const [lon, lat] = msg.payload.coordinates;
            viewer.entities.add({
              id: `incident-${msg.payload.id}`,
              position: Cesium.Cartesian3.fromDegrees(lon, lat),
              point: {
                pixelSize: 10,
                color: Cesium.Color.fromCssColorString("#ef4444"),
                outlineColor: Cesium.Color.WHITE,
                outlineWidth: 2,
              },
              label: {
                text: msg.payload.title,
                font: "12px Inter, sans-serif",
                fillColor: Cesium.Color.WHITE,
                pixelOffset: new Cesium.Cartesian2(0, -20),
              },
            });
          }
        }
      } catch {
        // Ignore malformed messages
      }
    };

    return () => {
      ws.close();
    };
  }, [viewer, addAlert, addIncident]);
}
