// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { Viewer } from "cesium";

const CITY_CAMERAS: Record<string, { lon: number; lat: number; altitude: number }> = {
  lagos: { lon: 3.3792, lat: 6.5244, altitude: 80000 },
  abuja: { lon: 7.4898, lat: 9.0765, altitude: 80000 },
  kano: { lon: 8.5167, lat: 12.0, altitude: 80000 },
  ibadan: { lon: 3.9, lat: 7.3775, altitude: 80000 },
};

export function useCesiumViewer(
  containerRef: RefObject<HTMLDivElement>,
  activeCity: string,
): { viewer: Viewer | null; isReady: boolean } {
  const viewerRef = useRef<Viewer | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current || viewerRef.current) return;

    let mounted = true;

    async function initCesium() {
      const Cesium = (await import("cesium")).default ?? (await import("cesium"));

      if (!mounted || !containerRef.current) return;

      // Configure Cesium Ion token (users should set their own via env)
      const ionToken = process.env["NEXT_PUBLIC_CESIUM_ION_TOKEN"];
      if (ionToken) {
        Cesium.Ion.defaultAccessToken = ionToken;
      }

      const viewer = new Cesium.Viewer(containerRef.current, {
        terrain: Cesium.Terrain.fromWorldTerrain(),
        baseLayerPicker: false,
        navigationHelpButton: false,
        sceneModePicker: false,
        geocoder: false,
        homeButton: false,
        fullscreenButton: false,
        animation: false,
        timeline: false,
        infoBox: false,
        selectionIndicator: false,
        shadows: false,
        shouldAnimate: true,
      });

      // Dark atmosphere
      viewer.scene.skyAtmosphere.show = true;
      viewer.scene.globe.enableLighting = true;
      viewer.scene.fog.enabled = true;

      // Fly to city
      const cam = CITY_CAMERAS[activeCity] ?? CITY_CAMERAS["lagos"]!;
      viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(cam.lon, cam.lat, cam.altitude),
        duration: 2,
      });

      viewerRef.current = viewer;
      if (mounted) setIsReady(true);
    }

    initCesium().catch(console.error);

    return () => {
      mounted = false;
    };
  }, [containerRef]);

  // Fly to city when it changes
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !isReady) return;

    const Cesium = (window as any).Cesium;
    const cam = CITY_CAMERAS[activeCity] ?? CITY_CAMERAS["lagos"]!;

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(cam.lon, cam.lat, cam.altitude),
      duration: 2.5,
    });
  }, [activeCity, isReady]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (viewerRef.current && !viewerRef.current.isDestroyed()) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  return { viewer: viewerRef.current, isReady };
}
