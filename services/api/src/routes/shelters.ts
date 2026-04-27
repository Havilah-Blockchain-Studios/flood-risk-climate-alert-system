// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { Router } from "express";
import { query } from "../db";

export const sheltersRouter = Router();

/**
 * GET /api/v1/shelters
 * Returns all active emergency shelters as GeoJSON.
 */
sheltersRouter.get("/", async (req, res, next) => {
  try {
    const city = (req.query["city"] as string) ?? "lagos";

    const rows = await query(
      `SELECT id, name, capacity, current_occupancy, status, contact,
              ST_AsGeoJSON(location)::jsonb AS location
       FROM emergency_shelters
       WHERE city = $1 AND status != 'closed'
       ORDER BY name`,
      [city],
    );

    res.json({
      type: "FeatureCollection",
      features: rows.map((s) => ({
        type: "Feature",
        id: s["id"],
        geometry: s["location"],
        properties: {
          name: s["name"],
          capacity: s["capacity"],
          currentOccupancy: s["current_occupancy"],
          availableSpaces: (s["capacity"] as number) - (s["current_occupancy"] as number),
          occupancyPct: Math.round(((s["current_occupancy"] as number) / (s["capacity"] as number)) * 100),
          status: s["status"],
          contact: s["contact"],
        },
      })),
    });
  } catch (err) {
    next(err);
  }
});
