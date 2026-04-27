// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

import type { Request, Response, NextFunction, ErrorRequestHandler } from "express";

export interface ApiError extends Error {
  statusCode?: number;
  code?: string;
}

export const errorHandler: ErrorRequestHandler = (
  err: ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const status = err.statusCode ?? 500;
  const message = status < 500 ? err.message : "Internal server error";

  if (status >= 500) {
    console.error("[api] Unhandled error:", err);
  }

  res.status(status).json({
    error: {
      message,
      code: err.code ?? "INTERNAL_ERROR",
    },
  });
};

export function createError(message: string, statusCode: number, code?: string): ApiError {
  const err = new Error(message) as ApiError;
  err.statusCode = statusCode;
  err.code = code;
  return err;
}
