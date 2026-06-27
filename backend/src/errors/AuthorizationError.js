/**
 * ==========================================================
 * File: AuthorizationError.js
 * Purpose: Custom Error for 403 Forbidden scenarios
 * ==========================================================
 */

import AppError from "./AppError.js";

class AuthorizationError extends AppError {
  constructor(message = "Access denied / forbidden", code = "FORBIDDEN") {
    super(message, 403, code);
  }
}

export default AuthorizationError;
