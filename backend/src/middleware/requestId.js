/**
 * ==========================================================
 * File: requestId.js
 * Purpose: Request ID Middleware
 * ==========================================================
 */

let counter = 0;

const getLocalDateString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
};

export const requestId = (req, res, next) => {
  counter = (counter + 1) % 1000000;
  const dateStr = getLocalDateString();
  const reqId = `IH-${dateStr}-${String(counter).padStart(6, "0")}`;
  
  req.id = reqId;
  res.setHeader("X-Request-ID", reqId);
  next();
};
