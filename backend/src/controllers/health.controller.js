/**
 * ==========================================
 * File: health.controller.js
 * Purpose: Health Check Controller
 * ==========================================
 */

import { sendSuccess } from "../utils/response.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getHealthStatus = asyncHandler(async (req, res) => {
  return sendSuccess(res, {
    message: "InterviewHub Backend is running 🚀",
  });
});
