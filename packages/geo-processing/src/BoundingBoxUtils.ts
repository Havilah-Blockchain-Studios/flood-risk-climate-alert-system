// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

type BBox = [number, number, number, number]; // [west, south, east, north]

/** Utility functions for bounding box operations. */
export class BoundingBoxUtils {
  /** Lagos metropolitan area bounding box */
  static readonly LAGOS: BBox = [2.7, 6.0, 4.1, 6.9];

  /** Abuja FCT bounding box */
  static readonly ABUJA: BBox = [6.5, 8.4, 8.0, 9.5];

  /** Kano metropolitan area */
  static readonly KANO: BBox = [7.5, 11.5, 9.5, 12.5];

  /** Ibadan metropolitan area */
  static readonly IBADAN: BBox = [3.5, 7.0, 4.3, 7.7];

  static expand(bbox: BBox, marginDeg: number): BBox {
    return [
      bbox[0] - marginDeg,
      bbox[1] - marginDeg,
      bbox[2] + marginDeg,
      bbox[3] + marginDeg,
    ];
  }

  static intersects(a: BBox, b: BBox): boolean {
    return a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  }

  static contains(outer: BBox, inner: BBox): boolean {
    return (
      inner[0] >= outer[0] &&
      inner[1] >= outer[1] &&
      inner[2] <= outer[2] &&
      inner[3] <= outer[3]
    );
  }

  static centerPoint(bbox: BBox): [number, number] {
    return [(bbox[0] + bbox[2]) / 2, (bbox[1] + bbox[3]) / 2];
  }

  static areaKm2(bbox: BBox): number {
    const latKm = (bbox[3] - bbox[1]) * 111.32;
    const midLat = (bbox[1] + bbox[3]) / 2;
    const lonKm = (bbox[2] - bbox[0]) * 111.32 * Math.cos((midLat * Math.PI) / 180);
    return latKm * lonKm;
  }

  /** Convert to Overpass API order [south, west, north, east] */
  static toOverpassOrder(bbox: BBox): [number, number, number, number] {
    return [bbox[1], bbox[0], bbox[3], bbox[2]];
  }
}
