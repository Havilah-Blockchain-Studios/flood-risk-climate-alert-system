// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { WebSocketServer, WebSocket } from "ws";

export type AlertMessage =
  | { type: "alert"; payload: FloodAlertPayload }
  | { type: "incident"; payload: IncidentPayload }
  | { type: "weather_warning"; payload: WeatherWarningPayload }
  | { type: "ping" };

interface FloodAlertPayload {
  id: string;
  level: "low" | "medium" | "high" | "extreme";
  message: string;
  issuedAt: string;
  expiresAt: string;
  city?: string;
}

interface IncidentPayload {
  id: string;
  title: string;
  location: string;
  severity: string;
  reportedAt: string;
  coordinates?: [number, number];
  description?: string;
}

interface WeatherWarningPayload {
  city: string;
  precipitationMm: number;
  precipitationProbabilityPct: number;
  forecastHour: number;
  threshold: number;
}

/**
 * AlertBroadcaster manages WebSocket client connections and fans out
 * alert messages to all connected subscribers.
 */
export class AlertBroadcaster {
  private wss: WebSocketServer;

  constructor(wss: WebSocketServer) {
    this.wss = wss;
    this.setupConnectionHandler();
  }

  get clientCount(): number {
    return this.wss.clients.size;
  }

  broadcast(message: Record<string, unknown>) {
    const payload = JSON.stringify(message);
    let sent = 0;

    for (const client of this.wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
        sent++;
      }
    }

    console.log(`[broadcaster] Broadcast to ${sent}/${this.wss.clients.size} clients:`, message.type);
  }

  broadcastAlert(alert: FloodAlertPayload) {
    this.broadcast({ type: "alert", payload: alert });
  }

  broadcastIncident(incident: IncidentPayload) {
    this.broadcast({ type: "incident", payload: incident });
  }

  broadcastWeatherWarning(warning: WeatherWarningPayload) {
    this.broadcast({ type: "weather_warning", payload: warning });
  }

  private setupConnectionHandler() {
    this.wss.on("connection", (ws, req) => {
      const ip = req.socket.remoteAddress;
      console.log(`[broadcaster] Client connected: ${ip} (total: ${this.wss.clients.size})`);

      // Send current connection confirmation
      ws.send(JSON.stringify({ type: "connected", timestamp: new Date().toISOString() }));

      // Keep-alive ping
      const pingInterval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.ping();
        }
      }, 30_000);

      ws.on("close", () => {
        clearInterval(pingInterval);
        console.log(`[broadcaster] Client disconnected (remaining: ${this.wss.clients.size})`);
      });

      ws.on("error", (err) => {
        console.error("[broadcaster] Client error:", err.message);
      });
    });
  }
}
