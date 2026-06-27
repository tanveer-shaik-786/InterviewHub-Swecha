/**
 * ==========================================================
 * File: ValidationError.js
 * Purpose: Custom Error for 400 Bad Request / validation failures
 * ==========================================================
 */

import AppError from "./AppError.js";

class ValidationError extends AppError {
  constructor(message = "Validation failed", errors = null) {
    super(message, 400, "VALIDATION_ERROR", errors);
  }
}

export default ValidationError;
