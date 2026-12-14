// Central environment access. Import this instead of reading process.env directly.
import "dotenv/config";

const REQUIRED_KEYS = ["MONGO_URI", "JWT_SECRET"];

function trimTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function parseOrigins(value) {
  return String(value || "")
    .split(",")
    .map((origin) => trimTrailingSlash(origin.trim()))
    .filter(Boolean);
}

export function assertEnv() {
  const missing = REQUIRED_KEYS.filter(
    (key) => !String(process.env[key] || "").trim(),
  );

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}. Copy .env.example to .env and fill them in.`,
    );
  }

  if (String(process.env.JWT_SECRET).trim().length < 16) {
    throw new Error("JWT_SECRET must be at least 16 characters long.");
  }
}

export const config = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || "",
  jwtSecret: process.env.JWT_SECRET || "",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientOrigins: [
    ...new Set([
      ...parseOrigins(
        process.env.CLIENT_URL || "http://localhost:5173,http://127.0.0.1:5173",
      ),
      ...parseOrigins(process.env.ADMIN_URL),
    ]),
  ],
  smtp: {
    host: process.env.SMTP_HOST || "",
    port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 0,
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    from: process.env.EMAIL_FROM || "",
    notifyTo: process.env.ENQUIRY_NOTIFY_TO || process.env.SMTP_USER || "",
  },
};

export default config;
