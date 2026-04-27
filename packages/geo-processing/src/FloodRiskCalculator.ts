// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { FloodRiskResult } from "./types";

interface RiskInput {
  zoneId: string;
  meanElevationM: number;
  drainageCapacityMmPerHour: number;
  expectedRainfallMmPerHour: number;
  distanceToWaterbodyM: number;
  historicalFloodFrequency: number;
  populationDensityPerKm2: number;
  areaKm2: number;
}

/**
 * FloodRiskCalculator computes a composite flood risk score for geographic zones
 * using a weighted multi-factor model.
 *
 * Factors:
 *  - Elevation (lower = higher risk)
 *  - Drainage capacity vs. expected rainfall
 *  - Proximity to water bodies
 *  - Historical flood frequency
 */
export class FloodRiskCalculator {
  calculate(input: RiskInput): FloodRiskResult {
    const elevationScore = this.elevationScore(input.meanElevationM);
    const drainageScore = this.drainageScore(
      input.drainageCapacityMmPerHour,
      input.expectedRainfallMmPerHour,
    );
    const proximityScore = this.proximityScore(input.distanceToWaterbodyM);
    const historicalScore = Math.min(input.historicalFloodFrequency / 10, 1);

    // Weighted composite score (0-1)
    const composite =
      elevationScore * 0.35 +
      drainageScore * 0.30 +
      proximityScore * 0.20 +
      historicalScore * 0.15;

    const floodProbability = Math.round(composite * 100);
    const riskLevel = this.classifyRisk(composite);
    const expectedWaterDepthM = composite * 4;
    const vulnerablePopulation = Math.round(
      input.areaKm2 * input.populationDensityPerKm2 * composite,
    );

    return {
      zoneId: input.zoneId,
      riskLevel,
      floodProbability,
      expectedWaterDepthM: Math.round(expectedWaterDepthM * 10) / 10,
      affectedAreaKm2: Math.round(input.areaKm2 * composite * 10) / 10,
      vulnerablePopulation,
    };
  }

  private elevationScore(elevationM: number): number {
    if (elevationM <= 0) return 1.0;
    if (elevationM <= 5) return 0.85;
    if (elevationM <= 15) return 0.6;
    if (elevationM <= 30) return 0.35;
    return 0.1;
  }

  private drainageScore(capacityMmh: number, rainfallMmh: number): number {
    if (capacityMmh <= 0) return 1.0;
    const ratio = rainfallMmh / capacityMmh;
    return Math.min(ratio, 1);
  }

  private proximityScore(distanceM: number): number {
    if (distanceM <= 50) return 1.0;
    if (distanceM <= 200) return 0.8;
    if (distanceM <= 500) return 0.55;
    if (distanceM <= 1000) return 0.3;
    return 0.1;
  }

  private classifyRisk(score: number): FloodRiskResult["riskLevel"] {
    if (score >= 0.75) return "extreme";
    if (score >= 0.5) return "high";
    if (score >= 0.25) return "medium";
    return "low";
  }
}
