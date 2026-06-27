import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import routes from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";
import NotFoundError from "./errors/NotFoundError.js";
import { requestId } from "./middleware/requestId.js";

const app = express();

// Request ID
app.use(requestId);

// Security
app.use(helmet());

// Enable CORS
app.use(cors());

// Logging
app.use(morgan("dev"));

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookies
app.use(cookieParser());

// Routes
app.use("/api/v1", routes);

// Catch-all for unmatched API routes
app.all("/api/*any", (req, res, next) => {
  next(new NotFoundError(`API route '${req.originalUrl}' does not exist.`, "ROUTE_NOT_FOUND"));
});

// Global Error Handler
app.use(errorHandler);

export default app;