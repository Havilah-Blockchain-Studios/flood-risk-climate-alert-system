// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { floodZonesRouter } from "./routes/floodZones";
import { incidentsRouter } from "./routes/incidents";
import { crowdReportsRouter } from "./routes/crowdReports";
import { weatherRouter } from "./routes/weather";
import { sheltersRouter } from "./routes/shelters";
import { errorHandler } from "./middleware/errorHandler";
import { requestLogger } from "./middleware/requestLogger";

const app = express();
const PORT = process.env["PORT"] ?? 3001;

// Security & parsing middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env["ALLOWED_ORIGINS"]?.split(",") ?? [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:3003",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  }),
);
app.use(express.json({ limit: "10mb" }));
app.use(requestLogger);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "flood-risk-api", timestamp: new Date().toISOString() });
});

// API routes
app.use("/api/v1/flood-zones", floodZonesRouter);
app.use("/api/v1/incidents", incidentsRouter);
app.use("/api/v1/crowd-reports", crowdReportsRouter);
app.use("/api/v1/weather", weatherRouter);
app.use("/api/v1/shelters", sheltersRouter);

// Error handler (must be last)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[api] Flood Risk API running on http://localhost:${PORT}`);
});

export default app;
