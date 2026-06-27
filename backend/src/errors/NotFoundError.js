/**
 * ==========================================================
 * File: NotFoundError.js
 * Purpose: Custom Error for 404 Not Found scenarios
 * ==========================================================
 */

import AppError from "./AppError.js";

class NotFoundError extends AppError {
  constructor(message = "Resource not found", code = "NOT_FOUND") {
    super(message, 404, code);
  }
}

export default NotFoundError;
