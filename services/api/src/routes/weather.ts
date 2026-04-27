// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import { Router } from "express";
import { OpenMeteoConnector } from "@flood-risk/data-connectors";

export const weatherRouter = Router();

const connector = new OpenMeteoConnector();

const CITY_COORDS: Record<string, [number, number]> = {
  lagos: [6.5244, 3.3792],
  abuja: [9.0765, 7.4898],
  kano: [12.0, 8.5167],
  ibadan: [7.3775, 3.9],
};

/**
 * GET /api/v1/weather/current?city=lagos
 */
weatherRouter.get("/current", async (req, res, next) => {
  try {
    const city = (req.query["city"] as string) ?? "lagos";
    const coords = CITY_COORDS[city] ?? CITY_COORDS["lagos"]!;

    const observation = await connector.getCurrentConditions(coords[0], coords[1]);
    res.json(observation);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/v1/weather/forecast?city=lagos&days=3
 */
weatherRouter.get("/forecast", async (req, res, next) => {
  try {
    const city = (req.query["city"] as string) ?? "lagos";
    const days = Math.min(parseInt((req.query["days"] as string) ?? "3", 10), 7);
    const coords = CITY_COORDS[city] ?? CITY_COORDS["lagos"]!;

    const forecast = await connector.getRainfallForecast(coords[0], coords[1], days);
    res.json({ city, forecast });
  } catch (err) {
    next(err);
  }
});
