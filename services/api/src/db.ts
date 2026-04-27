// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { Pool } from "pg";

/**
 * PostgreSQL connection pool with PostGIS extension.
 *
 * Required env vars:
 *   DATABASE_URL=postgres://user:password@localhost:5432/flooddb
 *
 * PostGIS setup:
 *   CREATE EXTENSION IF NOT EXISTS postgis;
 */
export const db = new Pool({
  connectionString: process.env["DATABASE_URL"] ?? "postgres://flood:flood@localhost:5432/flooddb",
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

db.on("error", (err) => {
  console.error("[db] Unexpected pool error", err);
});

/**
 * Run a parameterized query. Returns all rows.
 */
export async function query<T extends Record<string, unknown>>(
  sql: string,
  params?: unknown[],
): Promise<T[]> {
  const result = await db.query<T>(sql, params);
  return result.rows;
}

/**
 * Run a query and return the first row or null.
 */
export async function queryOne<T extends Record<string, unknown>>(
  sql: string,
  params?: unknown[],
): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}
