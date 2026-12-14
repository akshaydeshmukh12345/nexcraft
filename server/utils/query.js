// Query-string helpers. Everything that reaches Mongo goes through these first.

export function safeString(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Only returns the value when it is one of the allowed strings.
export function pickAllowed(value, allowed) {
  const clean = safeString(value).toLowerCase();
  return allowed.includes(clean) ? clean : "";
}

export function buildCaseInsensitiveSearch(search, fields) {
  const clean = safeString(search);

  if (!clean) {
    return null;
  }

  const pattern = new RegExp(escapeRegex(clean), "i");
  return fields.map((field) => ({ [field]: pattern }));
}
