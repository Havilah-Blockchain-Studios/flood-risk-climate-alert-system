// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export type LayerId =
  | "floodZones"
  | "drainage"
  | "elevation"
  | "rainfall"
  | "shelters"
  | "roads";

export type RiskLevel = "low" | "medium" | "high" | "extreme";
export type Severity = "low" | "medium" | "high" | "critical";

export interface FloodAlert {
  id: string;
  level: RiskLevel;
  message: string;
  issuedAt: string;
  expiresAt: string;
}

export interface FloodIncident {
  id: string;
  title: string;
  location: string;
  severity: Severity;
  reportedAt: string;
  description?: string;
  coordinates?: [number, number];
}

interface FloodState {
  // Viewer
  activeCity: string;
  waterLevelMeters: number;
  isSimulating: boolean;
  simulationHour: number;
  baseTime: Date;
  activeLayers: LayerId[];

  // Alerts & incidents
  activeAlerts: FloodAlert[];
  incidents: FloodIncident[];
  alertCount: number;

  // Actions
  setActiveCity: (city: string) => void;
  setWaterLevel: (level: number) => void;
  toggleSimulation: () => void;
  setSimulationHour: (hour: number) => void;
  toggleLayer: (layer: LayerId) => void;
  addAlert: (alert: FloodAlert) => void;
  dismissAlert: (id: string) => void;
  addIncident: (incident: FloodIncident) => void;
}

const SEED_ALERTS: FloodAlert[] = [
  {
    id: "alert-1",
    level: "high",
    message:
      "Heavy rainfall expected in Lekki and Victoria Island. Flood risk elevated. Residents in low-lying areas should prepare for possible evacuation.",
    issuedAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
  },
];

const SEED_INCIDENTS: FloodIncident[] = [
  {
    id: "inc-1",
    title: "Road flooded",
    location: "Ozumba Mbadiwe Ave, Victoria Island",
    severity: "high",
    reportedAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    description: "Road completely submerged, traffic diverted via Adeola Hopewell",
    coordinates: [3.4316, 6.4281],
  },
  {
    id: "inc-2",
    title: "Drainage overflow",
    location: "Jakande Estate, Lekki",
    severity: "medium",
    reportedAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    coordinates: [3.5472, 6.4396],
  },
  {
    id: "inc-3",
    title: "Property flooding",
    location: "Alapere, Ketu",
    severity: "critical",
    reportedAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    description: "Ground-floor units flooded. Residents evacuated to nearby school.",
    coordinates: [3.3978, 6.5933],
  },
];

export const useFloodStore = create<FloodState>()(
  immer((set) => ({
    activeCity: "lagos",
    waterLevelMeters: 0,
    isSimulating: false,
    simulationHour: 0,
    baseTime: new Date(),
    activeLayers: ["floodZones", "roads"],
    activeAlerts: SEED_ALERTS,
    incidents: SEED_INCIDENTS,
    alertCount: SEED_ALERTS.length,

    setActiveCity: (city) =>
      set((state) => {
        state.activeCity = city;
      }),

    setWaterLevel: (level) =>
      set((state) => {
        state.waterLevelMeters = level;
      }),

    toggleSimulation: () =>
      set((state) => {
        state.isSimulating = !state.isSimulating;
      }),

    setSimulationHour: (hour) =>
      set((state) => {
        state.simulationHour = hour;
      }),

    toggleLayer: (layer) =>
      set((state) => {
        const idx = state.activeLayers.indexOf(layer);
        if (idx >= 0) {
          state.activeLayers.splice(idx, 1);
        } else {
          state.activeLayers.push(layer);
        }
      }),

    addAlert: (alert) =>
      set((state) => {
        state.activeAlerts.push(alert);
        state.alertCount = state.activeAlerts.length;
      }),

    dismissAlert: (id) =>
      set((state) => {
        state.activeAlerts = state.activeAlerts.filter((a) => a.id !== id);
        state.alertCount = state.activeAlerts.length;
      }),

    addIncident: (incident) =>
      set((state) => {
        state.incidents.unshift(incident);
      }),
  })),
);
