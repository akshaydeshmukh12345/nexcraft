import express from "express";
import cors from "cors";

import routes from "./routes/index.js";
import config from "./config/env.js";
import { errorHandler, notFound } from "./middleware/error.middleware.js";
import {
  requestContext,
  securityHeaders,
} from "./middleware/security.middleware.js";

const app = express();

app.disable("x-powered-by");

// Trust the first proxy so rate limiting sees real client IPs.
app.set("trust proxy", 1);

app.use(requestContext);
app.use(securityHeaders);

app.use(
  cors({
    origin: config.clientOrigins,
    credentials: true,
  }),
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));

// Root health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "NexCraftEra API is running!",
  });
});

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
