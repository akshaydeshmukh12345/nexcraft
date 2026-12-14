import ApiError from "../utils/ApiError.js";
import { email, text } from "./helpers.js";

export function validateLoginPayload(body = {}) {
  const emailAddress = email(body.email);

  if (typeof body.password !== "string" || body.password.length === 0) {
    throw ApiError.badRequest("Password is required");
  }

  if (body.password.length > 128) {
    throw ApiError.badRequest("Password is too long");
  }

  return {
    email: emailAddress,
    password: body.password,
  };
}

export function validateSignupOtpPayload(body = {}) {
  return { email: email(body.email) };
}

export function validateRegistrationPayload(body = {}) {
  if (Object.prototype.hasOwnProperty.call(body, "role")) {
    throw ApiError.badRequest("Role is assigned by the server");
  }

  const password = body.password;
  if (typeof password !== "string" || password.length < 12) {
    throw ApiError.badRequest("Password must be at least 12 characters");
  }
  if (password.length > 128) {
    throw ApiError.badRequest("Password cannot exceed 128 characters");
  }
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    throw ApiError.badRequest(
      "Password must include lowercase, uppercase, and numeric characters",
    );
  }

  const otp = text(body.otp, { field: "Email verification code", required: true, max: 6 });
  if (!/^\d{6}$/.test(otp)) {
    throw ApiError.badRequest("Enter the 6-digit email verification code");
  }

  return {
    name: text(body.name, { field: "Full name", required: true, max: 100 }),
    email: email(body.email),
    password,
    otp,
  };
}

export function validateProfileUpdate(body = {}) {
  return {
    name: text(body.name, { field: "Name", required: true, max: 100 }),
  };
}
