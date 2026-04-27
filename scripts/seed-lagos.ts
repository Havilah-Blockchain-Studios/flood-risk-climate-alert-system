#!/usr/bin/env tsx
// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

/**
 * Seed Lagos sample data into PostGIS.
 *
 * Usage:
 *   DATABASE_URL=postgres://flood:flood@localhost:5432/flooddb npx tsx scripts/seed-lagos.ts
 */

import { readFileSync } from "fs";
import { join } from "path";
import { Pool } from "pg";

const DATABASE_URL =
  process.env["DATABASE_URL"] ?? "postgres://flood:flood@localhost:5432/flooddb";

const db = new Pool({ connectionString: DATABASE_URL });

async function seedFloodZones() {
  const raw = readFileSync(
    join(process.cwd(), "data/lagos-samples/flood-zones.geojson"),
    "utf-8",
  );
  const geojson = JSON.parse(raw) as {
    features: Array<{
      id: string;
      properties: Record<string, unknown>;
      geometry: unknown;
    }>;
  };

  console.log(`[seed] Loading ${geojson.features.length} flood zones...`);

  for (const feature of geojson.features) {
    const { name, riskLevel, floodProbability, populationAffected } = feature.properties as {
      name: string;
      riskLevel: string;
      floodProbability: number;
      populationAffected: number;
    };

    await db.query(
      `INSERT INTO flood_zones (id, name, risk_level, flood_probability, population_affected, geom)
       VALUES ($1, $2, $3, $4, $5, ST_GeomFromGeoJSON($6))
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         risk_level = EXCLUDED.risk_level,
         flood_probability = EXCLUDED.flood_probability,
         population_affected = EXCLUDED.population_affected,
         geom = EXCLUDED.geom,
         updated_at = NOW()`,
      [
        feature.id,
        name,
        riskLevel,
        floodProbability,
        populationAffected,
        JSON.stringify(feature.geometry),
      ],
    );
  }
  console.log("[seed] Flood zones loaded.");
}

async function seedShelters() {
  const raw = readFileSync(
    join(process.cwd(), "data/lagos-samples/shelters.geojson"),
    "utf-8",
  );
  const geojson = JSON.parse(raw) as {
    features: Array<{
      id: string;
      properties: Record<string, unknown>;
      geometry: { coordinates: [number, number] };
    }>;
  };

  console.log(`[seed] Loading ${geojson.features.length} shelters...`);

  for (const feature of geojson.features) {
    const props = feature.properties as {
      name: string;
      capacity: number;
      status: string;
      contact?: string;
    };
    const [lon, lat] = feature.geometry.coordinates;

    await db.query(
      `INSERT INTO emergency_shelters (id, name, city, capacity, status, contact, location)
       VALUES ($1, $2, 'lagos', $3, $4, $5, ST_SetSRID(ST_MakePoint($6, $7), 4326))
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         capacity = EXCLUDED.capacity,
         status = EXCLUDED.status,
         contact = EXCLUDED.contact,
         location = EXCLUDED.location,
         updated_at = NOW()`,
      [feature.id, props.name, props.capacity, props.status, props.contact ?? null, lon, lat],
    );
  }
  console.log("[seed] Shelters loaded.");
}

async function main() {
  console.log("[seed] Connecting to database...");
  await db.query("SELECT 1");
  console.log("[seed] Connected.");

  await seedFloodZones();
  await seedShelters();

  console.log("[seed] Done.");
  await db.end();
}

main().catch((err) => {
  console.error("[seed] Error:", err);
  process.exit(1);
});
