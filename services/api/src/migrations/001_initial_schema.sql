-- Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

-- Enable PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Flood risk zones
CREATE TABLE IF NOT EXISTS flood_zones (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  risk_level    TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high', 'extreme')),
  flood_probability   INTEGER NOT NULL CHECK (flood_probability BETWEEN 0 AND 100),
  population_affected INTEGER,
  source        TEXT,
  geom          GEOMETRY(MULTIPOLYGON, 4326) NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS flood_zones_geom_idx ON flood_zones USING GIST (geom);
CREATE INDEX IF NOT EXISTS flood_zones_risk_idx ON flood_zones (risk_level);

-- Flood incidents
CREATE TABLE IF NOT EXISTS incidents (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title         TEXT NOT NULL,
  location      TEXT NOT NULL,
  severity      TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  status        TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'responding', 'resolved')),
  description   TEXT,
  assigned_team TEXT,
  coordinates   GEOMETRY(POINT, 4326),
  reported_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS incidents_coords_idx ON incidents USING GIST (coordinates);
CREATE INDEX IF NOT EXISTS incidents_severity_idx ON incidents (severity);
CREATE INDEX IF NOT EXISTS incidents_status_idx ON incidents (status);
CREATE INDEX IF NOT EXISTS incidents_reported_at_idx ON incidents (reported_at DESC);

-- Crowd-sourced flood reports
CREATE TABLE IF NOT EXISTS crowd_reports (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type        TEXT NOT NULL CHECK (type IN ('road_flooded', 'building_flooded', 'drainage_blocked', 'person_trapped', 'other')),
  severity    TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  description TEXT NOT NULL,
  source      TEXT NOT NULL CHECK (source IN ('mobile_app', 'twitter', 'whatsapp', 'call_center')),
  verified    BOOLEAN NOT NULL DEFAULT FALSE,
  coordinates GEOMETRY(POINT, 4326) NOT NULL,
  reported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS crowd_reports_coords_idx ON crowd_reports USING GIST (coordinates);
CREATE INDEX IF NOT EXISTS crowd_reports_reported_at_idx ON crowd_reports (reported_at DESC);

-- Emergency shelters
CREATE TABLE IF NOT EXISTS emergency_shelters (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              TEXT NOT NULL,
  city              TEXT NOT NULL DEFAULT 'lagos',
  capacity          INTEGER NOT NULL,
  current_occupancy INTEGER NOT NULL DEFAULT 0,
  status            TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'full', 'closed')),
  contact           TEXT,
  location          GEOMETRY(POINT, 4326) NOT NULL,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS shelters_location_idx ON emergency_shelters USING GIST (location);
CREATE INDEX IF NOT EXISTS shelters_city_idx ON emergency_shelters (city);
