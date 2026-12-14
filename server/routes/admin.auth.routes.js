import express from "express";
import {
  login,
  getMe,
  logout,
  registerWithEmailVerification,
  sendSignupVerificationCode,
} from "../controllers/admin.auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { rateLimit } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

// Public: Admin login
router.route("/login").post(login);

// Public registration endpoints are throttled independently by client IP.
router.route("/signup-otp").post(
  rateLimit({
    scope: "admin-signup-otp",
    windowMs: 60 * 60 * 1000,
    max: 5,
    message: "Too many verification code requests. Try again later.",
  }),
  sendSignupVerificationCode,
);

router.route("/register").post(
  rateLimit({
    scope: "admin-register",
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: "Too many registration attempts. Try again later.",
  }),
  registerWithEmailVerification,
);

// Private: Get current admin profile
router.route("/me").get(protect, getMe);

// Private: Admin logout
router.route("/logout").post(protect, logout);

export default router;
