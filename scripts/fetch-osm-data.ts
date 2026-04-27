#!/usr/bin/env tsx
// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

/**
 * Fetch OpenStreetMap drainage infrastructure for a given city using the Overpass API.
 * Saves the result as GeoJSON to the data directory.
 *
 * Usage:
 *   npx tsx scripts/fetch-osm-data.ts --city lagos
 */

import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";
import { OpenStreetMapConnector, BoundingBoxUtils } from "../packages/geo-processing/src";

const CITY_ARGS: Record<string, [number, number, number, number]> = {
  lagos: BoundingBoxUtils.LAGOS,
  abuja: BoundingBoxUtils.ABUJA,
  kano: BoundingBoxUtils.KANO,
  ibadan: BoundingBoxUtils.IBADAN,
};

async function main() {
  const cityArg = process.argv.find((a) => a.startsWith("--city="))?.split("=")[1]
    ?? process.argv[process.argv.indexOf("--city") + 1]
    ?? "lagos";

  const bounds = CITY_ARGS[cityArg];
  if (!bounds) {
    console.error(`Unknown city: ${cityArg}. Available: ${Object.keys(CITY_ARGS).join(", ")}`);
    process.exit(1);
  }

  console.log(`[fetch-osm] Fetching drainage data for ${cityArg}...`);

  const connector = new OpenStreetMapConnector();
  const overpassBounds = BoundingBoxUtils.toOverpassOrder(bounds);
  const features = await connector.getDrainageNetwork(overpassBounds);

  console.log(`[fetch-osm] Got ${features.length} drainage features.`);

  const geojson = {
    type: "FeatureCollection",
    _metadata: {
      city: cityArg,
      fetchedAt: new Date().toISOString(),
      source: "OpenStreetMap via Overpass API",
      copyright:
        "Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.",
    },
    features: features.map((f) => ({
      type: "Feature",
      id: f.id,
      properties: { type: f.type, ...f.tags },
      geometry: {
        type: "LineString",
        coordinates: f.coordinates,
      },
    })),
  };

  const outDir = join(process.cwd(), `data/${cityArg}-samples`);
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "drainage.geojson");
  writeFileSync(outPath, JSON.stringify(geojson, null, 2));
  console.log(`[fetch-osm] Saved to ${outPath}`);
}

main().catch((err) => {
  console.error("[fetch-osm] Error:", err);
  process.exit(1);
});
