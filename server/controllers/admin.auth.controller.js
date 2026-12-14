import jwt from "jsonwebtoken";

import Admin from "../models/Admin.js";
import SignupOtp from "../models/SignupOtp.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  validateLoginPayload,
  validateRegistrationPayload,
  validateSignupOtpPayload,
} from "../validators/auth.validator.js";
import {
  sendSignupOtpEmail,
  verifyEmailTransport,
} from "../services/email.service.js";
import {
  registerWithVerifiedOtp,
  sendSignupOtp,
} from "../services/signup.service.js";
import {
  checkRateLimit,
  resetRateLimit,
} from "../middleware/rateLimit.middleware.js";
import { effectiveAccountStatus } from "../config/admin-permissions.js";

const LOGIN_LIMIT = {
  scope: "admin-login",
  windowMs: 15 * 60 * 1000,
  max: 5,
};

// @desc    Send an email verification code for console registration
// @route   POST /api/admin/auth/signup-otp
// @access  Public
export const sendSignupVerificationCode = asyncHandler(async (req, res) => {
  const { email } = validateSignupOtpPayload(req.body);
  const emailStatus = await verifyEmailTransport();
  if (!emailStatus.configured || !emailStatus.verified) {
    return res.status(503).json({
      success: false,
      message: emailStatus.message,
    });
  }

  let result;
  try {
    result = await sendSignupOtp({
      OtpModel: SignupOtp,
      email,
      sendEmail: sendSignupOtpEmail,
    });
  } catch (error) {
    if (error.status === 503) {
      return res.status(503).json({
        success: false,
        message: error.message,
      });
    }
    throw error;
  }

  res.status(200).json({
    success: true,
    data: {
      expiresAt: result.expiresAt,
      resendAfter: result.resendAfter,
    },
    message: result.message,
  });
});

// @desc    Create a restricted admin after verifying the email code
// @route   POST /api/admin/auth/register
// @access  Public, OTP required
export const registerWithEmailVerification = asyncHandler(async (req, res) => {
  const { name, email, password, otp } = validateRegistrationPayload(req.body);
  const adminUser = await registerWithVerifiedOtp({
    OtpModel: SignupOtp,
    AdminModel: Admin,
    name,
    email,
    password,
    otp,
  });

  res.status(201).json({
    success: true,
    data: {
      id: adminUser._id,
      name: adminUser.name,
      email: adminUser.email,
      role: adminUser.role,
      status: effectiveAccountStatus(adminUser),
    },
    message: "Account created. It will be available after superadmin approval.",
  });
});

// @desc    Admin login
// @route   POST /api/admin/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = validateLoginPayload(req.body);

  const attempt = checkRateLimit(req, { ...LOGIN_LIMIT, extra: email });

  if (!attempt.allowed) {
    res.setHeader("Retry-After", String(attempt.retryAfter || 60));
    res.status(429);
    throw new Error(
      "Too many sign-in attempts. Please try again in a few minutes.",
    );
  }

  const adminUser = await Admin.findOne({ email }).select("+password");

  if (!adminUser) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const passwordMatches = await adminUser.comparePassword(password);

  if (!passwordMatches) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const accountStatus = effectiveAccountStatus(adminUser);
  if (accountStatus !== "active") {
    return res.status(403).json({
      success: false,
      code: accountStatus === "pending" ? "ACCOUNT_PENDING" : "ACCOUNT_DISABLED",
      message:
        accountStatus === "pending"
          ? "Your account is awaiting superadmin approval."
          : "This account is disabled. Please contact a superadmin.",
    });
  }

  // A successful sign-in clears the attempt counter for this email.
  resetRateLimit(req, { ...LOGIN_LIMIT, extra: email });

  const token = jwt.sign(
    { id: adminUser._id, role: adminUser.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
  );

  res.status(200).json({
    success: true,
    data: {
      token,
      admin: {
        id: adminUser._id,
        name: adminUser.name,
        email: adminUser.email,
        role: adminUser.role,
        status: accountStatus,
      },
    },
    message: "Login successful",
  });
});

// @desc    Get current admin profile
// @route   GET /api/admin/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: req.admin,
  });
});

// @desc    Admin logout
// @route   POST /api/admin/auth/logout
// @access  Private
export const logout = asyncHandler(async (req, res) => {
  // Tokens are stateless; the client discards the session.
  res.status(200).json({
    success: true,
    data: {},
    message: "Logout successful",
  });
});
