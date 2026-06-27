/**
 * ==========================================================
 * File: DatabaseError.js
 * Purpose: Custom Error for 500 Database Query/Connection failures
 * ==========================================================
 */

import AppError from "./AppError.js";

class DatabaseError extends AppError {
  constructor(message = "Database operation failed", code = "DATABASE_ERROR") {
    super(message, 500, code);
  }
}

export default DatabaseError;
