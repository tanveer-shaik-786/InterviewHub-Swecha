/**
 * ==========================================================
 * File: ConflictError.js
 * Purpose: Custom Error for 409 Conflict scenarios
 * ==========================================================
 */

import AppError from "./AppError.js";

class ConflictError extends AppError {
  constructor(message = "Resource state conflict", code = "CONFLICT") {
    super(message, 409, code);
  }
}

export default ConflictError;
