// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { Request, Response, NextFunction } from "express";

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    const level = res.statusCode >= 500 ? "ERROR" : res.statusCode >= 400 ? "WARN" : "INFO";
    console.log(
      `[api] ${level} ${req.method} ${req.path} ${res.statusCode} ${duration}ms`,
    );
  });
  next();
}
