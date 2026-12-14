import jwt from "jsonwebtoken";

import Admin from "../models/Admin.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { effectiveAccountStatus, hasAdminPermission } from "../config/admin-permissions.js";

function readBearerToken(req) {
  const header = req.headers.authorization;

  if (!header || typeof header !== "string") {
    return null;
  }

  const parts = header.trim().split(/\s+/);

  // Exactly "Bearer <token>"; anything else is rejected.
  if (parts.length !== 2 || parts[0].toLowerCase() !== "bearer") {
    return null;
  }

  return parts[1];
}

export function createProtect({
  AdminModel = Admin,
  verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET),
} = {}) {
  const middleware = asyncHandler(async (req, res, next) => {
    const token = readBearerToken(req);

    if (!token) {
      res.status(401);
      throw new Error("Not authorized, no token");
    }

    let decoded;

    try {
      decoded = verifyToken(token);
    } catch (error) {
      res.status(401);
      throw new Error(
        error.name === "TokenExpiredError"
          ? "Session expired, please sign in again"
          : "Not authorized, token invalid",
      );
    }

    const adminUser = await AdminModel.findById(decoded.id).select(
      "-password -resetPasswordToken -resetPasswordExpires -accountMutationVersion",
    );

    if (!adminUser) {
      res.status(401);
      throw new Error("Not authorized, admin not found");
    }

    if (effectiveAccountStatus(adminUser) !== "active") {
      res.status(401);
      throw new Error("This account is not active. Please contact a superadmin.");
    }

    req.admin = adminUser;
    next();
  });
  middleware.requiresAuthentication = true;
  return middleware;
}

export const protect = createProtect();

export function requirePermission(permission) {
  const middleware = asyncHandler(async (req, res, next) => {
    if (!hasAdminPermission(req.admin, permission)) {
      throw ApiError.forbidden("You do not have permission to perform this action");
    }
    next();
  });
  middleware.requiredPermission = permission;
  return middleware;
}

// Backwards-compatible superadmin guard for existing imports.
export const admin = asyncHandler(async (req, res, next) => {
  if (req.admin?.role !== "superadmin" || effectiveAccountStatus(req.admin) !== "active") {
    res.status(403);
    throw ApiError.forbidden("Not authorized as superadmin");
  }
  next();
});
