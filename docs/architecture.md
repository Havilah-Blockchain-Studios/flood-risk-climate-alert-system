# Architecture Overview

> Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

## System Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (Browser)                        │
│                                                                  │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────────┐ │
│  │  web-dashboard   │  │  public-portal   │  │emergency-cons.│ │
│  │  (port 3000)     │  │  (port 3003)     │  │ (port 3001)   │ │
│  │  Next.js+CesiumJS│  │  Next.js         │  │ Next.js       │ │
│  └────────┬─────────┘  └──────────────────┘  └───────┬───────┘ │
│           │                                           │         │
└───────────┼───────────────────────────────────────────┼─────────┘
            │ HTTP REST                     WebSocket   │
            ▼                                           ▼
┌───────────────────────┐              ┌───────────────────────────┐
│     services/api      │              │  services/realtime-alerts │
│     (port 3001)       │              │       (port 3002)         │
│  Express + PostGIS    │◄─broadcast───│  WebSocket + WeatherPoller│
└───────────┬───────────┘              └──────────────┬────────────┘
            │                                         │
            ▼                                         ▼
┌───────────────────────┐              ┌───────────────────────────┐
│   PostgreSQL+PostGIS  │              │   Open-Meteo Weather API  │
│   (flood zones,       │              │   (free, no key required) │
│    incidents, etc.)   │              └───────────────────────────┘
└───────────────────────┘
```

## Data Flow

### 3D Flood Visualization
1. Browser loads `web-dashboard` Next.js app
2. `useCesiumViewer` hook initializes Cesium viewer with NASA world terrain
3. `useFloodLayers` hook loads Lagos flood zone GeoJSON onto the 3D globe
4. User adjusts water level slider → `FloodSimulator` renders water surface entity at chosen elevation
5. `TerrainAnalyzer` samples DEM elevation to estimate inundated area

### Real-Time Alerts
1. `WeatherPoller` in `realtime-alerts` service fetches Open-Meteo every 2 minutes
2. If rainfall forecast exceeds thresholds, `AlertBroadcaster` fans out a WebSocket message
3. All connected clients (`web-dashboard`, `emergency-console`) receive the alert
4. Alerts appear in the `AlertBanner` component and `AlertFeed` component

### Crowd Reports
1. Users submit flood reports via the public portal form
2. `POST /api/v1/crowd-reports` stores the report in PostGIS
3. API service calls `POST /internal/broadcast` on the realtime service
4. Alert broadcast fans out to all WebSocket clients

## Packages

```
packages/
  cesium-flood-engine/    # Cesium visualization primitives
    FloodSimulator        # Animated water rise
    TerrainAnalyzer       # DEM sampling via Cesium
    WaterSurfaceRenderer  # Water polygon entity management
    DrainageFlowRenderer  # Drainage network polylines

  data-connectors/        # External API clients
    OpenMeteoConnector    # Free weather API
    OpenStreetMapConnector # Overpass API for OSM data
    NasaSrtmConnector     # SRTM elevation tiles
    CopernicusConnector   # Climate Data Store
    CrowdReportConnector  # Internal crowd reports API

  geo-processing/         # Geospatial computation
    GeoJsonPipeline       # GeoJSON transformations
    FloodRiskCalculator   # Multi-factor risk scoring
    TerrainTileGenerator  # Web Mercator tile utilities
    BoundingBoxUtils      # City bounding box constants
```

## Database Schema

All spatial data stored in PostgreSQL + PostGIS (EPSG:4326):

- `flood_zones` — risk zone polygons with risk level and population
- `incidents` — flood incident points with severity and status
- `crowd_reports` — crowd-sourced report points
- `emergency_shelters` — shelter locations with capacity

## Technology Choices

| Concern | Choice | Reason |
|---------|--------|--------|
| 3D globe | CesiumJS | Best-in-class open 3D geospatial engine |
| Terrain | Cesium World Terrain (SRTM) | Free + global coverage |
| Weather | Open-Meteo | Free, no API key, global coverage |
| OSM data | Overpass API | Free infrastructure data |
| Spatial DB | PostGIS | Industry standard for geospatial queries |
| Monorepo | Turborepo | Fast incremental builds |
| Frontend | Next.js 14 | SSR + App Router |
| State | Zustand | Lightweight, Immer-based |
