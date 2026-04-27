// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { Router } from "express";
import { z } from "zod";
import { query, queryOne } from "../db";
import { createError } from "../middleware/errorHandler";

export const crowdReportsRouter = Router();

const ReportSchema = z.object({
  coordinates: z.tuple([z.number(), z.number()]),
  type: z.enum(["road_flooded", "building_flooded", "drainage_blocked", "person_trapped", "other"]),
  severity: z.enum(["low", "medium", "high", "critical"]),
  description: z.string().min(1).max(1000),
  source: z.enum(["mobile_app", "twitter", "whatsapp", "call_center"]).default("mobile_app"),
});

/**
 * GET /api/v1/crowd-reports
 * Fetch verified crowd reports, optionally filtered.
 */
crowdReportsRouter.get("/", async (req, res, next) => {
  try {
    const { since, severity, verified, limit = "100", bounds } = req.query as Record<string, string>;

    const conditions: string[] = ["1=1"];
    const params: unknown[] = [];
    let idx = 1;

    if (since) {
      conditions.push(`reported_at > $${idx++}`);
      params.push(new Date(since));
    }

    if (severity) {
      conditions.push(`severity = $${idx++}`);
      params.push(severity);
    }

    if (verified !== undefined) {
      conditions.push(`verified = $${idx++}`);
      params.push(verified === "true");
    }

    if (bounds) {
      const [west, south, east, north] = bounds.split(",").map(Number);
      conditions.push(`ST_Within(coordinates, ST_MakeEnvelope($${idx++}, $${idx++}, $${idx++}, $${idx++}, 4326))`);
      params.push(west, south, east, north);
    }

    const rows = await query(
      `SELECT id, type, severity, description, source, verified, reported_at,
              ST_AsGeoJSON(coordinates)::jsonb AS coordinates
       FROM crowd_reports
       WHERE ${conditions.join(" AND ")}
       ORDER BY reported_at DESC
       LIMIT $${idx}`,
      [...params, parseInt(limit, 10)],
    );

    res.json({ reports: rows, total: rows.length });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/crowd-reports
 * Submit a new crowd-sourced report.
 */
crowdReportsRouter.post("/", async (req, res, next) => {
  try {
    const parsed = ReportSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(createError("Invalid report data", 400, "VALIDATION_ERROR"));
    }

    const { coordinates, type, severity, description, source } = parsed.data;

    const row = await queryOne(
      `INSERT INTO crowd_reports (coordinates, type, severity, description, source, verified, reported_at)
       VALUES (ST_SetSRID(ST_MakePoint($1, $2), 4326), $3, $4, $5, $6, false, NOW())
       RETURNING id, type, severity, description, source, verified, reported_at`,
      [coordinates[0], coordinates[1], type, severity, description, source],
    );

    res.status(201).json(row);
  } catch (err) {
    next(err);
  }
});
