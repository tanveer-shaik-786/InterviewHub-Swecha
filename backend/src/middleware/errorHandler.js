/**
 * ==========================================================
 * File: errorHandler.js
 * Purpose: Global Error Handling Middleware
 * ==========================================================
 */

import { sendError } from "../utils/response.js";
import AppError from "../errors/AppError.js";

export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err);

  if (err instanceof AppError) {
    return sendError(res, {
      statusCode: err.statusCode,
      message: err.message,
      code: err.code,
      errors: err.errors || (process.env.NODE_ENV === "development" ? err.stack : null),
      path: req.originalUrl,
    });
  }

  return sendError(res, {
    statusCode: err.statusCode || 500,
    message: err.message || "Internal Server Error",
    code: err.code || "INTERNAL_SERVER_ERROR",
    errors: process.env.NODE_ENV === "development" ? err.stack : null,
    path: req.originalUrl,
  });
};
