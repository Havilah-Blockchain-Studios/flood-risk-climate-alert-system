// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { Router } from "express";
import { z } from "zod";
import { query } from "../db";
import { createError } from "../middleware/errorHandler";

export const floodZonesRouter = Router();

const BoundsSchema = z.object({
  west: z.coerce.number().min(-180).max(180),
  south: z.coerce.number().min(-90).max(90),
  east: z.coerce.number().min(-180).max(180),
  north: z.coerce.number().min(-90).max(90),
});

/**
 * GET /api/v1/flood-zones
 * Returns flood risk zones as GeoJSON for a given bounding box.
 *
 * Query params: west, south, east, north (degrees)
 */
floodZonesRouter.get("/", async (req, res, next) => {
  try {
    const parsed = BoundsSchema.safeParse(req.query);
    if (!parsed.success) {
      return next(createError("Invalid bounding box parameters", 400, "INVALID_BOUNDS"));
    }

    const { west, south, east, north } = parsed.data;

    // PostGIS spatial query: fetch zones intersecting the bounding box
    const zones = await query<{ id: string; name: string; risk_level: string; geom: string }>(`
      SELECT
        id,
        name,
        risk_level,
        flood_probability,
        population_affected,
        ST_AsGeoJSON(geom)::jsonb AS geom
      FROM flood_zones
      WHERE ST_Intersects(
        geom,
        ST_MakeEnvelope($1, $2, $3, $4, 4326)
      )
      ORDER BY flood_probability DESC
      LIMIT 200
    `, [west, south, east, north]);

    res.json({
      type: "FeatureCollection",
      features: zones.map((z) => ({
        type: "Feature",
        id: z.id,
        geometry: z.geom,
        properties: {
          name: z.name,
          riskLevel: z["risk_level"],
          floodProbability: z["flood_probability"],
          populationAffected: z["population_affected"],
        },
      })),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/v1/flood-zones/:id
 * Returns a single flood zone by ID.
 */
floodZonesRouter.get("/:id", async (req, res, next) => {
  try {
    const zones = await query(
      `SELECT id, name, risk_level, flood_probability, population_affected,
              ST_AsGeoJSON(geom)::jsonb AS geom
       FROM flood_zones WHERE id = $1`,
      [req.params["id"]],
    );

    if (zones.length === 0) {
      return next(createError("Flood zone not found", 404, "NOT_FOUND"));
    }

    res.json(zones[0]);
  } catch (err) {
    next(err);
  }
});
