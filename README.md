# Flood Risk & Climate Alert System

> Open source Cesium-based geospatial platform for flood risk visualization and emergency preparedness in Nigerian cities.

Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

---

## Overview

This system helps cities in Nigeria visualize, understand, and respond to flooding risks using 3D mapping, real-time data layers, and community education tools. Built for scalability across multiple African cities and designed to integrate with open data sources.

**Positioning Statement:** This project leverages open geospatial technologies to improve flood resilience in African cities by transforming fragmented environmental data into actionable 3D intelligence for governments, responders, and communities.

## Applications

| App | Description |
|-----|-------------|
| `apps/web-dashboard` | Main 3D flood simulation viewer powered by CesiumJS |
| `apps/public-portal` | Community education and interactive risk maps |
| `apps/emergency-console` | Real-time emergency response operations dashboard |

## Packages

| Package | Description |
|---------|-------------|
| `packages/cesium-flood-engine` | CesiumJS flood simulation and terrain rendering utilities |
| `packages/data-connectors` | Connectors for OSM, NASA SRTM, weather APIs, and crowd-sourced data |
| `packages/geo-processing` | GeoJSON pipelines, terrain tile generation, raster conversion |

## Services

| Service | Description |
|---------|-------------|
| `services/api` | Node.js/TypeScript REST API with PostGIS spatial queries |
| `services/realtime-alerts` | WebSocket-based real-time flood alert broadcasting |

## Tech Stack

- **Frontend:** React, Next.js, CesiumJS, Tailwind CSS
- **Backend:** Node.js, TypeScript, Express, PostGIS
- **Real-time:** WebSockets (Socket.IO)
- **Data:** GeoJSON, OpenStreetMap, NASA SRTM, Copernicus
- **Infra:** Docker, GitHub Actions CI/CD

## Getting Started

### Prerequisites

- Node.js >= 20
- npm >= 10
- Docker & Docker Compose (for services)
- PostgreSQL + PostGIS (for API service)

### Install

```bash
npm install
```

### Development

```bash
# Run all apps and services in dev mode
npm run dev

# Run a specific app
cd apps/web-dashboard && npm run dev
```

### Build

```bash
npm run build
```

### Lint & Type-check

```bash
npm run lint
npm run typecheck
```

## Data Sources

| Source | Data |
|--------|------|
| OpenStreetMap | Roads, drainage, infrastructure |
| NASA SRTM | Elevation / terrain data |
| Copernicus Climate | Climate / rainfall datasets |
| Open-Meteo | Weather API (open, no key required) |
| Government GIS | Nigerian drainage and road data (where available) |

## Development Roadmap

**Phase 1** — Lagos terrain model, basic flood overlay simulation
**Phase 2** — Data connectors, emergency dashboard
**Phase 3** — Real-time alerts, multi-city expansion

## Repository Structure

```
flood-risk-climate-alert-system/
├── apps/
│   ├── web-dashboard/       # 3D CesiumJS viewer
│   ├── public-portal/       # Community education portal
│   └── emergency-console/   # Emergency response dashboard
├── packages/
│   ├── cesium-flood-engine/ # Flood simulation utilities
│   ├── data-connectors/     # Open data API connectors
│   └── geo-processing/      # GeoJSON & terrain processing
├── services/
│   ├── api/                 # REST API + PostGIS
│   └── realtime-alerts/     # WebSocket alert service
├── data/
│   └── lagos-samples/       # Sample Lagos geospatial data
├── docs/                    # Documentation
├── scripts/                 # Utility scripts
└── .github/workflows/       # CI/CD pipelines
```

## Contributing

Contributions are welcome. Please open an issue before submitting large changes.

---

Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.
