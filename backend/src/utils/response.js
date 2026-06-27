/**
 * ==========================================================
 * File: response.js
 * Purpose: Standard API Response Helpers
 * ==========================================================
 */

export const sendSuccess = (
  res,
  {
    statusCode = 200,
    message = "Success",
    data = {},
    meta = {},
  } = {}
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    meta,
    requestId: res.req ? res.req.id : null,
    timestamp: new Date().toISOString(),
  });
};

export const sendError = (
  res,
  {
    statusCode = 500,
    message = "Something went wrong",
    code = "INTERNAL_SERVER_ERROR",
    errors = null,
    path = null,
  } = {}
) => {
  const errorPayload = {
    code,
    message,
    statusCode,
  };

  if (errors) {
    errorPayload.details = errors;
  }

  return res.status(statusCode).json({
    success: false,
    error: errorPayload,
    requestId: res.req ? res.req.id : null,
    timestamp: new Date().toISOString(),
    path,
  });
};
