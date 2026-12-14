// Express API entry point: validates env, connects the database and starts the server.
import "dotenv/config";

import mongoose from "mongoose";

import app from "./app.js";
import { assertEnv, config } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { verifyEmailTransport } from "./services/email.service.js";

let server;

async function start() {
  assertEnv();
  await connectDB();

  const emailStatus = await verifyEmailTransport();
  if (!emailStatus.configured || !emailStatus.verified) {
    console.warn(`Email delivery unavailable: ${emailStatus.message}`);
  } else {
    console.log("SMTP connection verified.");
  }

  server = app.listen(config.port, () => {
    console.log(`NexCraftEra server running on port ${config.port}`);
  });
}

async function shutdown(signal) {
  console.log(`${signal} received, shutting down gracefully.`);

  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }

  await mongoose.disconnect();
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
  shutdown("uncaughtException").catch(() => process.exit(1));
});

start().catch((error) => {
  console.error("Failed to start the NexCraftEra server:", error.message);
  process.exit(1);
});
