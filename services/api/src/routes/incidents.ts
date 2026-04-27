// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { Router } from "express";
import { z } from "zod";
import { query, queryOne } from "../db";
import { createError } from "../middleware/errorHandler";

export const incidentsRouter = Router();

const IncidentCreateSchema = z.object({
  title: z.string().min(1).max(200),
  location: z.string().min(1).max(200),
  severity: z.enum(["low", "medium", "high", "critical"]),
  description: z.string().max(2000).optional(),
  coordinates: z.tuple([z.number(), z.number()]).optional(),
  assignedTeam: z.string().max(100).optional(),
});

/**
 * GET /api/v1/incidents
 * List incidents with optional filters.
 */
incidentsRouter.get("/", async (req, res, next) => {
  try {
    const { severity, status, limit = "50" } = req.query as Record<string, string>;

    const conditions: string[] = ["1=1"];
    const params: unknown[] = [];
    let idx = 1;

    if (severity) {
      conditions.push(`severity = $${idx++}`);
      params.push(severity);
    }

    if (status) {
      conditions.push(`status = $${idx++}`);
      params.push(status);
    }

    const rows = await query(
      `SELECT id, title, location, severity, status, assigned_team,
              reported_at, description,
              ST_AsGeoJSON(coordinates)::jsonb AS coordinates
       FROM incidents
       WHERE ${conditions.join(" AND ")}
       ORDER BY reported_at DESC
       LIMIT $${idx}`,
      [...params, parseInt(limit, 10)],
    );

    res.json({ incidents: rows, total: rows.length });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/incidents
 * Create a new flood incident.
 */
incidentsRouter.post("/", async (req, res, next) => {
  try {
    const parsed = IncidentCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(createError("Invalid incident data", 400, "VALIDATION_ERROR"));
    }

    const { title, location, severity, description, coordinates, assignedTeam } = parsed.data;

    const coordSql = coordinates
      ? `ST_SetSRID(ST_MakePoint($6, $7), 4326)`
      : "NULL";

    const params: unknown[] = [title, location, severity, description ?? null, assignedTeam ?? null];
    if (coordinates) params.push(coordinates[0], coordinates[1]);

    const row = await queryOne(
      `INSERT INTO incidents (title, location, severity, description, assigned_team, coordinates, status, reported_at)
       VALUES ($1, $2, $3, $4, $5, ${coordSql}, 'open', NOW())
       RETURNING id, title, location, severity, status, reported_at`,
      params,
    );

    res.status(201).json(row);
  } catch (err) {
    next(err);
  }
});

/**
 * PATCH /api/v1/incidents/:id/status
 * Update incident status.
 */
incidentsRouter.patch("/:id/status", async (req, res, next) => {
  try {
    const { status } = z
      .object({ status: z.enum(["open", "responding", "resolved"]) })
      .parse(req.body);

    const row = await queryOne(
      `UPDATE incidents SET status = $1, updated_at = NOW()
       WHERE id = $2 RETURNING id, status`,
      [status, req.params["id"]],
    );

    if (!row) return next(createError("Incident not found", 404, "NOT_FOUND"));
    res.json(row);
  } catch (err) {
    next(err);
  }
});
