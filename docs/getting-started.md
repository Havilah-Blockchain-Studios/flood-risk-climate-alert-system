# Getting Started

> Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

## Prerequisites

- **Node.js** >= 20.0.0
- **npm** >= 10
- **Docker** & **Docker Compose** (for the database)
- A free **Cesium Ion** account for terrain tiles (optional for development)

## 1. Clone & Install

```bash
git clone <repo-url> flood-risk-climate-alert-system
cd flood-risk-climate-alert-system
npm install
```

## 2. Set Up Environment Variables

Copy the example env files for each app and service you want to run:

```bash
cp apps/web-dashboard/.env.example apps/web-dashboard/.env.local
cp apps/emergency-console/.env.example apps/emergency-console/.env.local
cp services/api/.env.example services/api/.env
cp services/realtime-alerts/.env.example services/realtime-alerts/.env
```

Edit `apps/web-dashboard/.env.local` and set your Cesium Ion token:

```
NEXT_PUBLIC_CESIUM_ION_TOKEN=your_token_here
```

Get a free token at [https://cesium.com/ion/signup](https://cesium.com/ion/signup).

## 3. Start the Database

```bash
# Start PostgreSQL + PostGIS via Docker
docker compose up -d db

# Run migrations
psql $DATABASE_URL < services/api/src/migrations/001_initial_schema.sql

# Load Lagos sample data
npm run seed:lagos
```

## 4. Run in Development

Run all apps and services concurrently via Turborepo:

```bash
npm run dev
```

Or run individual apps:

```bash
# 3D Flood Viewer (http://localhost:3000)
cd apps/web-dashboard && npm run dev

# Public Education Portal (http://localhost:3003)
cd apps/public-portal && npm run dev

# Emergency Console (http://localhost:3001)
cd apps/emergency-console && npm run dev

# REST API (http://localhost:3001)
cd services/api && npm run dev

# Real-time Alerts WebSocket (ws://localhost:3002)
cd services/realtime-alerts && npm run dev
```

## 5. Build for Production

```bash
npm run build
```

## Docker Compose (Full Stack)

```bash
docker compose up
```

This starts:
- PostgreSQL + PostGIS
- REST API service
- Real-time alerts service
- All three Next.js apps (served via nginx)

## Data Loading

### Load Lagos GeoJSON into PostGIS

```bash
npm run seed:lagos
```

This script uses `ogr2ogr` to load:
- `data/lagos-samples/flood-zones.geojson` → `flood_zones` table
- `data/lagos-samples/shelters.geojson` → `emergency_shelters` table

### Fetch Live OSM Data

```bash
npm run fetch:osm -- --city lagos
```

This queries the Overpass API for Lagos drainage infrastructure and saves it to `data/lagos-samples/drainage.geojson`.

## Troubleshooting

**Cesium not rendering:** Check that `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` headers are set (configured in `next.config.js`).

**PostGIS connection failed:** Ensure Docker is running and `DATABASE_URL` is correct.

**WebSocket disconnects:** Check that `NEXT_PUBLIC_ALERTS_WS_URL` points to the running realtime-alerts service.
