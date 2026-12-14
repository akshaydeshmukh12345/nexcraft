import mongoose from "mongoose";

import ApiError from "../utils/ApiError.js";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function text(
  value,
  { field = "Field", required = false, max = 500, min = 0 } = {},
) {
  if (value === undefined || value === null) {
    if (required) {
      throw ApiError.badRequest(`${field} is required`);
    }
    return "";
  }

  if (typeof value !== "string") {
    throw ApiError.badRequest(`${field} must be text`);
  }

  const clean = value.trim();

  if (required && !clean) {
    throw ApiError.badRequest(`${field} is required`);
  }

  if (min > 0 && clean.length < min) {
    throw ApiError.badRequest(`${field} must be at least ${min} characters`);
  }

  if (clean.length > max) {
    throw ApiError.badRequest(`${field} cannot exceed ${max} characters`);
  }

  return clean;
}

export function email(value, { field = "Email", required = true } = {}) {
  const clean = text(value, { field, required, max: 200 }).toLowerCase();

  if (clean && !EMAIL_PATTERN.test(clean)) {
    throw ApiError.badRequest(`${field} must be a valid email address`);
  }

  return clean;
}

export function oneOf(value, allowed, { field = "Value", fallback = "" } = {}) {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  if (typeof value !== "string" || !allowed.includes(value)) {
    throw ApiError.badRequest(
      `${field} must be one of: ${allowed.join(", ")}`,
    );
  }

  return value;
}

export function boolean(value) {
  return value === true || value === "true";
}

export function numberInRange(
  value,
  { field = "Value", min, max, fallback } = {},
) {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw ApiError.badRequest(`${field} must be a number`);
  }

  if (min !== undefined && parsed < min) {
    throw ApiError.badRequest(`${field} must be at least ${min}`);
  }

  if (max !== undefined && parsed > max) {
    throw ApiError.badRequest(`${field} must be at most ${max}`);
  }

  return parsed;
}

export function stringArray(
  value,
  { field = "List", maxItems = 20, maxLength = 500 } = {},
) {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (!Array.isArray(value)) {
    throw ApiError.badRequest(`${field} must be a list`);
  }

  if (value.length > maxItems) {
    throw ApiError.badRequest(`${field} cannot contain more than ${maxItems} items`);
  }

  return value
    .map((item) => {
      if (typeof item !== "string") {
        throw ApiError.badRequest(`${field} must only contain text values`);
      }

      const clean = item.trim();

      if (clean.length > maxLength) {
        throw ApiError.badRequest(
          `${field} items cannot exceed ${maxLength} characters`,
        );
      }

      return clean;
    })
    .filter(Boolean);
}

export function objectIdArray(value, { field = "List", maxItems = 20 } = {}) {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (!Array.isArray(value)) {
    throw ApiError.badRequest(`${field} must be a list`);
  }

  if (value.length > maxItems) {
    throw ApiError.badRequest(`${field} cannot contain more than ${maxItems} items`);
  }

  const ids = value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);

  if (ids.some((id) => !mongoose.Types.ObjectId.isValid(id))) {
    throw ApiError.badRequest(`${field} contains an invalid identifier`);
  }

  return ids;
}

export function objectId(
  value,
  { field = "Identifier", allowEmpty = true } = {},
) {
  if (value === undefined || value === null || value === "") {
    if (allowEmpty) {
      return null;
    }
    throw ApiError.badRequest(`${field} is required`);
  }

  if (typeof value !== "string" || !mongoose.Types.ObjectId.isValid(value)) {
    throw ApiError.badRequest(`${field} must be a valid identifier`);
  }

  return value;
}

// "Greenfield Advisory" -> "greenfield-advisory"
export function slugify(value, { field = "Slug", required = true } = {}) {
  const clean = text(value, { field, required, max: 200 })
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!clean) {
    throw ApiError.badRequest(`${field} is required`);
  }

  return clean;
}

export function hasAnyKey(source, keys) {
  return Boolean(
    source &&
      typeof source === "object" &&
      keys.some((key) => Object.prototype.hasOwnProperty.call(source, key)),
  );
}
