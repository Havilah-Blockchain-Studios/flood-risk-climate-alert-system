// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { DataConnectorConfig, CrowdReport } from "./types";

/**
 * CrowdReportConnector fetches verified crowd-sourced flood reports from the
 * internal API service. Reports are submitted via mobile app, WhatsApp bot, or call centre.
 */
export class CrowdReportConnector {
  private readonly apiUrl: string;
  private readonly timeoutMs: number;

  constructor(config: DataConnectorConfig = {}) {
    this.apiUrl =
      config.baseUrl ??
      (typeof process !== "undefined"
        ? (process.env["API_URL"] ?? "http://localhost:3001")
        : "http://localhost:3001");
    this.timeoutMs = config.timeoutMs ?? 10_000;
  }

  async getReports(options?: {
    bounds?: [number, number, number, number];
    since?: Date;
    severity?: CrowdReport["severity"];
    verified?: boolean;
    limit?: number;
  }): Promise<CrowdReport[]> {
    const params = new URLSearchParams();
    if (options?.since) params.set("since", options.since.toISOString());
    if (options?.severity) params.set("severity", options.severity);
    if (options?.verified !== undefined) params.set("verified", String(options.verified));
    if (options?.limit) params.set("limit", String(options.limit));
    if (options?.bounds) params.set("bounds", options.bounds.join(","));

    const url = `${this.apiUrl}/api/v1/crowd-reports?${params.toString()}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const res = await globalThis.fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`Crowd reports fetch failed: ${res.status}`);
      const data = (await res.json()) as { reports: CrowdReport[] };
      return data.reports.map((r) => ({
        ...r,
        reportedAt: new Date(r.reportedAt),
      }));
    } finally {
      clearTimeout(timer);
    }
  }

  async submitReport(
    report: Omit<CrowdReport, "id" | "verified" | "reportedAt">,
  ): Promise<CrowdReport> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const res = await globalThis.fetch(`${this.apiUrl}/api/v1/crowd-reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Report submission failed: ${res.status}`);
      return res.json() as Promise<CrowdReport>;
    } finally {
      clearTimeout(timer);
    }
  }
}
