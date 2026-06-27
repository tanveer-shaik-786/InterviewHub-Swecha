/**
 * ==========================================================
 * File: AuthenticationError.js
 * Purpose: Custom Error for 401 Unauthorized scenarios
 * ==========================================================
 */

import AppError from "./AppError.js";

class AuthenticationError extends AppError {
  constructor(message = "Authentication failed", code = "UNAUTHORIZED") {
    super(message, 401, code);
  }
}

export default AuthenticationError;
