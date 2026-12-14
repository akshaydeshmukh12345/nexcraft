// Lightweight in-memory rate limiting. No external state or dependencies.
const buckets = new Map();
const SWEEP_THRESHOLD = 5000;

export function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];

  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }

  return req.ip || req.socket?.remoteAddress || "unknown";
}

function sweep(now) {
  if (buckets.size < SWEEP_THRESHOLD) {
    return;
  }

  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
}

export function checkRateLimit(
  req,
  { scope = "default", windowMs = 15 * 60 * 1000, max = 10, extra = "" } = {},
) {
  const now = Date.now();
  const key = `${scope}:${getClientIp(req)}:${String(extra).toLowerCase()}`;
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    sweep(now);
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: max - 1 };
  }

  bucket.count += 1;

  return {
    allowed: bucket.count <= max,
    remaining: Math.max(0, max - bucket.count),
    retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
  };
}

export function resetRateLimit(
  req,
  { scope = "default", extra = "" } = {},
) {
  const key = `${scope}:${getClientIp(req)}:${String(extra).toLowerCase()}`;
  buckets.delete(key);
}

export function rateLimit(options = {}) {
  const message =
    options.message ||
    "Too many requests. Please try again in a few minutes.";

  return function rateLimitMiddleware(req, res, next) {
    const result = checkRateLimit(req, options);

    if (!result.allowed) {
      res.setHeader("Retry-After", String(result.retryAfter || 60));
      return res.status(429).json({
        success: false,
        message,
      });
    }

    return next();
  };
}

// Public enquiry submissions: 10 per 15 minutes per IP.
export const enquiryRateLimit = rateLimit({
  scope: "enquiry",
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many enquiry submissions. Please try again in a few minutes.",
});

// Public contact messages: 5 per hour per IP.
export const contactRateLimit = rateLimit({
  scope: "contact",
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: "Too many contact messages. Please try again later.",
});
