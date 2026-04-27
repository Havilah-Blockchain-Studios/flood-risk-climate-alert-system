# Lagos Sample Data

Sample geospatial datasets for the Lagos pilot area. These are synthesized datasets
for development and demonstration purposes.

**Do not use for operational emergency response without validation from LASEMA.**

## Files

| File | Description |
|------|-------------|
| `flood-zones.geojson` | Flood risk zone polygons with risk levels and population data |
| `shelters.geojson` | Emergency shelter point locations with capacity data |

## Data Sources (for production)

- **Flood zones**: Derived from NASA SRTM elevation + OpenStreetMap drainage + historical flood reports
- **Shelters**: Lagos State Emergency Management Agency (LASEMA) shelter registry

## Coordinate System

All data uses WGS84 (EPSG:4326).

## Loading into PostGIS

```bash
ogr2ogr -f PostgreSQL "PG:host=localhost dbname=flooddb user=flood" \
  flood-zones.geojson -nln flood_zones -overwrite

ogr2ogr -f PostgreSQL "PG:host=localhost dbname=flooddb user=flood" \
  shelters.geojson -nln emergency_shelters -overwrite
```

## Loading into Cesium

```typescript
// In your Next.js component:
const dataSource = await Cesium.GeoJsonDataSource.load('/data/lagos-samples/flood-zones.geojson');
viewer.dataSources.add(dataSource);
```

---

Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.
