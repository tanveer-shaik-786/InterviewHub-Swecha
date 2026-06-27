/**
 * ==========================================================
 * File: asyncHandler.js
 * Purpose: Wrapper to handle async route handler errors
 * ==========================================================
 */

export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
