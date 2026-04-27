// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { DataConnectorConfig } from "./types";

/**
 * Copernicus Climate Data Store (CDS) connector.
 * Provides access to ERA5 reanalysis data, seasonal forecasts, and climate indices.
 *
 * Requires a free CDS API key from: https://cds.climate.copernicus.eu/
 * Set the key via config.apiKey or the CDS_API_KEY environment variable.
 */
export interface CdsDatasetQuery {
  dataset: string;
  variables: string[];
  years?: string[];
  months?: string[];
  days?: string[];
  hours?: string[];
  area?: [number, number, number, number];
  format?: "grib" | "netcdf";
}

export interface ClimateSummary {
  periodStart: Date;
  periodEnd: Date;
  meanPrecipitationMm: number;
  maxPrecipitationMm: number;
  floodRiskIndex: number;
}

export class CopernicusConnector {
  private readonly apiUrl: string;
  private readonly apiKey: string | undefined;

  constructor(config: DataConnectorConfig = {}) {
    this.apiUrl = config.baseUrl ?? "https://cds.climate.copernicus.eu/api/v2";
    this.apiKey =
      config.apiKey ??
      (typeof process !== "undefined" ? process.env["CDS_API_KEY"] : undefined);
  }

  /**
   * Submit a CDS dataset retrieval request.
   * Returns a job ID; poll getJobResult() until complete.
   */
  async submitRetrievalRequest(query: CdsDatasetQuery): Promise<string> {
    this.requireApiKey();

    const res = await globalThis.fetch(
      `${this.apiUrl}/resources/${query.dataset}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${this.apiKey}:`).toString("base64")}`,
        },
        body: JSON.stringify({
          variable: query.variables,
          year: query.years ?? [],
          month: query.months ?? [],
          day: query.days ?? [],
          time: query.hours ?? [],
          area: query.area,
          format: query.format ?? "netcdf",
        }),
      },
    );

    if (!res.ok) throw new Error(`CDS request failed: ${res.status}`);
    const data = (await res.json()) as { request_id: string };
    return data.request_id;
  }

  /**
   * Get the status of a submitted CDS job.
   */
  async getJobStatus(requestId: string): Promise<"queued" | "running" | "completed" | "failed"> {
    this.requireApiKey();

    const res = await globalThis.fetch(`${this.apiUrl}/tasks/${requestId}`, {
      headers: {
        Authorization: `Basic ${Buffer.from(`${this.apiKey}:`).toString("base64")}`,
      },
    });

    if (!res.ok) throw new Error(`CDS status check failed: ${res.status}`);
    const data = (await res.json()) as { state: string };

    const stateMap: Record<string, "queued" | "running" | "completed" | "failed"> = {
      queued: "queued",
      running: "running",
      completed: "completed",
      failed: "failed",
    };

    return stateMap[data.state] ?? "queued";
  }

  private requireApiKey() {
    if (!this.apiKey) {
      throw new Error(
        "Copernicus CDS API key is required. Set config.apiKey or CDS_API_KEY env var. " +
          "Get a free key at https://cds.climate.copernicus.eu/",
      );
    }
  }
}
