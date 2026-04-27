// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import "dotenv/config";
import http from "http";
import express from "express";
import { WebSocketServer, WebSocket } from "ws";
import { AlertBroadcaster } from "./AlertBroadcaster";
import { WeatherPoller } from "./WeatherPoller";

const app = express();
const server = http.createServer(app);

const PORT = parseInt(process.env["PORT"] ?? "3002", 10);
const POLLING_INTERVAL_MS = parseInt(process.env["POLLING_INTERVAL_MS"] ?? "120000", 10);

// WebSocket server
const wss = new WebSocketServer({ server, path: "/ws" });
const broadcaster = new AlertBroadcaster(wss);

// HTTP health endpoint
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "flood-risk-realtime-alerts",
    connectedClients: broadcaster.clientCount,
    timestamp: new Date().toISOString(),
  });
});

// Broadcast endpoint — called internally by the API service when a new alert is created
app.use(express.json());
app.post("/internal/broadcast", (req, res) => {
  const secret = req.headers["x-internal-secret"];
  if (secret !== process.env["INTERNAL_SECRET"]) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }

  broadcaster.broadcast(req.body as Record<string, unknown>);
  res.json({ ok: true, clients: broadcaster.clientCount });
});

// Start weather polling (fetches real-time rainfall and broadcasts alerts)
const poller = new WeatherPoller(broadcaster, POLLING_INTERVAL_MS);
poller.start();

server.listen(PORT, () => {
  console.log(`[realtime-alerts] WebSocket server running on ws://localhost:${PORT}/ws`);
  console.log(`[realtime-alerts] HTTP health on http://localhost:${PORT}/health`);
});

process.on("SIGTERM", () => {
  poller.stop();
  server.close();
});
