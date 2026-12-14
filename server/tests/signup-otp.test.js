import assert from "node:assert/strict";
import { after, before, test } from "node:test";

import app from "../app.js";
import { admin } from "../middleware/auth.middleware.js";
import { verifyEmailTransport } from "../services/email.service.js";
import ApiError from "../utils/ApiError.js";
import { sendSignupOtp, registerWithVerifiedOtp } from "../services/signup.service.js";
import {
  validateRegistrationPayload,
  validateSignupOtpPayload,
} from "../validators/auth.validator.js";

process.env.JWT_SECRET ||= "test-only-secret-long-enough-for-hmac";
const password = "NexCraftSafePassword2026";
let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
});

function clone(value) {
  return value ? structuredClone(value) : value;
}

class FakeOtpModel {
  record = null;

  findOne(query) {
    return {
      select: async () => {
        const record = this.record;
        const matches = record && record.email === query.email &&
          (!query.expiresAt || record.expiresAt > query.expiresAt.$gt) &&
          (!Object.prototype.hasOwnProperty.call(query, "usedAt") || record.usedAt === null) &&
          (!query.attempts || record.attempts < query.attempts.$lt) &&
          (!query.claimId || record.claimId === undefined);
        return matches ? clone(record) : null;
      },
    };
  }

  async create(data) {
    if (this.record) {
      const error = new Error("duplicate");
      error.code = 11000;
      throw error;
    }
    this.record = {
      _id: "otp-record",
      usedAt: null,
      attempts: 0,
      ...clone(data),
    };
    return clone(this.record);
  }

  async findOneAndUpdate(filter, update) {
    const record = this.record;
    if (!record || filter._id !== record._id) return null;
    if (filter.claimId?.$exists === false && record.claimId !== undefined) return null;
    if (filter.claimId && typeof filter.claimId === "string" && record.claimId !== filter.claimId) return null;
    if (filter.lastSentAt && record.lastSentAt.getTime() !== filter.lastSentAt.getTime()) return null;
    if (filter.sendWindowStartedAt && record.sendWindowStartedAt.getTime() !== filter.sendWindowStartedAt.getTime()) return null;
    if (filter.sendsInWindow !== undefined && record.sendsInWindow !== filter.sendsInWindow) return null;
    if (filter.otpHash && record.otpHash !== filter.otpHash) return null;
    if (filter.expiresAt && !(record.expiresAt > filter.expiresAt.$gt)) return null;
    if (filter.usedAt === null && record.usedAt !== null) return null;
    if (filter.attempts && record.attempts >= filter.attempts.$lt) return null;
    Object.assign(record, update.$set || {});
    for (const key of Object.keys(update.$unset || {})) delete record[key];
    return clone(record);
  }

  async updateOne(filter, update) {
    if (!this.record || filter._id !== this.record._id) return { matchedCount: 0 };
    if (filter.claimId?.$exists === false && this.record.claimId !== undefined) return { matchedCount: 0 };
    if (typeof filter.claimId === "string" && this.record.claimId !== filter.claimId) return { matchedCount: 0 };
    if (filter.otpHash && this.record.otpHash !== filter.otpHash) return { matchedCount: 0 };
    if (filter.expiresAt && !(this.record.expiresAt > filter.expiresAt.$gt)) return { matchedCount: 0 };
    if (filter.attempts && this.record.attempts >= filter.attempts.$lt) return { matchedCount: 0 };
    if (update.$inc) {
      for (const [key, value] of Object.entries(update.$inc)) this.record[key] += value;
    }
    Object.assign(this.record, update.$set || {});
    for (const key of Object.keys(update.$unset || {})) delete this.record[key];
    return { matchedCount: 1 };
  }
}

test("OTP sender stores only an HMAC, expires in five minutes, and enforces cooldown", async () => {
  const OtpModel = new FakeOtpModel();
  const now = new Date("2026-12-14T12:00:00Z");
  let delivered;
  const sendEmail = async (message) => {
    delivered = message;
    return { sent: true };
  };

  const result = await sendSignupOtp({
    OtpModel,
    email: "person@example.com",
    sendEmail,
    now,
  });
  assert.match(delivered.otp, /^\d{6}$/);
  assert.notEqual(OtpModel.record.otpHash, delivered.otp);
  assert.equal(OtpModel.record.expiresAt.getTime() - now.getTime(), 5 * 60 * 1000);
  assert.equal(result.expiresAt.getTime(), OtpModel.record.expiresAt.getTime());
  assert.equal(JSON.stringify(result).includes(delivered.otp), false);
  await assert.rejects(
    sendSignupOtp({ OtpModel, email: "person@example.com", sendEmail, now: new Date(now.getTime() + 30_000) }),
    (error) => error instanceof ApiError && error.status === 429,
  );
});

test("OTP send frequency is limited per email", async () => {
  const OtpModel = new FakeOtpModel();
  const email = "person@example.com";
  const start = new Date("2026-12-14T12:00:00Z");
  const sendEmail = async () => ({ sent: true });
  for (let index = 0; index < 3; index += 1) {
    await sendSignupOtp({
      OtpModel,
      email,
      sendEmail,
      now: new Date(start.getTime() + index * 61_000),
    });
  }
  await assert.rejects(
    sendSignupOtp({ OtpModel, email, sendEmail, now: new Date(start.getTime() + 183_000) }),
    (error) => error instanceof ApiError && error.status === 429,
  );
});

test("invalid, expired, and reused OTPs cannot register an account", async () => {
  for (const state of ["wrong", "expired", "used"]) {
    const OtpModel = new FakeOtpModel();
    let otp;
    await sendSignupOtp({
      OtpModel,
      email: "person@example.com",
      sendEmail: async (message) => { otp = message.otp; return { sent: true }; },
      now: new Date("2026-12-14T12:00:00Z"),
    });
    if (state === "expired") OtpModel.record.expiresAt = new Date("2026-12-14T11:59:00Z");
    if (state === "used") OtpModel.record.usedAt = new Date();
    const AdminModel = {
      async exists() { return null; },
      async create() { assert.fail("Account must not be created"); },
    };
    await assert.rejects(
      registerWithVerifiedOtp({
        OtpModel,
        AdminModel,
        name: "NexCraft User",
        email: "person@example.com",
        password,
        otp: state === "wrong" ? (otp === "000000" ? "000001" : "000000") : otp,
        now: new Date("2026-12-14T12:01:00Z"),
      }),
      (error) => error instanceof ApiError && error.status === 400,
    );
  }
});

test("OTP attempts are capped at five", async () => {
  const OtpModel = new FakeOtpModel();
  let actualOtp;
  await sendSignupOtp({
    OtpModel,
    email: "person@example.com",
    sendEmail: async (message) => { actualOtp = message.otp; return { sent: true }; },
    now: new Date("2026-12-14T12:00:00Z"),
  });
  const AdminModel = { async exists() { return null; }, async create() { assert.fail(); } };
  for (let attempt = 0; attempt < 5; attempt += 1) {
    await assert.rejects(
      registerWithVerifiedOtp({
        OtpModel,
        AdminModel,
        name: "NexCraft User",
        email: "person@example.com",
        password,
        otp: actualOtp === "000000" ? "000001" : "000000",
        now: new Date("2026-12-14T12:01:00Z"),
      }),
      (error) => error.status === 400,
    );
  }
  assert.equal(OtpModel.record.attempts, 5);
});

test("successful registration assigns admin, saves first, then consumes OTP", async () => {
  const OtpModel = new FakeOtpModel();
  let otp;
  await sendSignupOtp({
    OtpModel,
    email: "person@example.com",
    sendEmail: async (message) => { otp = message.otp; return { sent: true }; },
    now: new Date("2026-12-14T12:00:00Z"),
  });
  const AdminModel = {
    async exists() { return null; },
    async create(records) {
      assert.equal(OtpModel.record.usedAt, null);
      assert.equal(records[0].role, "admin");
      assert.equal(records[0].status, "pending");
      return [{ _id: "new-admin", ...records[0] }];
    },
  };
  const account = await registerWithVerifiedOtp({
    OtpModel,
    AdminModel,
    name: "NexCraft User",
    email: "person@example.com",
    password,
    otp,
    now: new Date("2026-12-14T12:01:00Z"),
  });
  assert.equal(account.role, "admin");
  assert.ok(OtpModel.record.usedAt);
  assert.equal(OtpModel.record.otpHash, undefined);
});

test("existing account email cannot be registered again", async () => {
  const OtpModel = new FakeOtpModel();
  let otp;
  await sendSignupOtp({
    OtpModel,
    email: "person@example.com",
    sendEmail: async (message) => { otp = message.otp; return { sent: true }; },
    now: new Date("2026-12-14T12:00:00Z"),
  });
  const AdminModel = { async exists() { return { _id: "existing" }; }, async create() { assert.fail(); } };
  await assert.rejects(
    registerWithVerifiedOtp({
      OtpModel,
      AdminModel,
      name: "NexCraft User",
      email: "person@example.com",
      password,
      otp,
      now: new Date("2026-12-14T12:01:00Z"),
    }),
    (error) => error instanceof ApiError && error.status === 409,
  );
  assert.ok(OtpModel.record.usedAt);
});

test("registration validation checks OTP and password and rejects frontend roles", () => {
  assert.throws(() => validateSignupOtpPayload({ email: "not-an-email" }), /valid email/);
  assert.throws(() => validateRegistrationPayload({ name: "User", email: "person@example.com", password: "short", otp: "123456" }), /12 characters/);
  assert.throws(() => validateRegistrationPayload({ name: "User", email: "person@example.com", password, otp: "123456", role: "superadmin" }), /Role is assigned by the server/);
  assert.throws(() => validateRegistrationPayload({ name: "User", email: "person@example.com", password, otp: "12" }), /6-digit/);
});

test("a restricted admin is rejected by the existing superadmin middleware", async () => {
  let statusCode = 200;
  let nextError;
  await admin(
    { admin: { role: "admin" } },
    { status(code) { statusCode = code; return this; } },
    (error) => { nextError = error; },
  );
  assert.equal(statusCode, 403);
  assert.match(nextError.message, /Not authorized as superadmin/);
});

test("HTTP registration endpoint rejects a frontend-supplied role before database access", async () => {
  const response = await fetch(`${baseUrl}/api/admin/auth/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "NexCraft User",
      email: "person@example.com",
      password,
      otp: "123456",
      role: "superadmin",
    }),
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).message, /Role is assigned by the server/);
});

test("OTP endpoint reports missing SMTP configuration without sending mail or touching MongoDB", async () => {
  const keys = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"];
  const saved = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  for (const key of keys) delete process.env[key];
  try {
    const response = await fetch(`${baseUrl}/api/admin/auth/signup-otp`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "person@example.com" }),
    });
    assert.equal(response.status, 503);
    const body = await response.json();
    assert.match(body.message, /Missing:/);
    assert.match(body.message, /EMAIL_FROM/);
  } finally {
    for (const key of keys) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  }
});

test("HTTP registration validates weak passwords before database access", async () => {
  const response = await fetch(`${baseUrl}/api/admin/auth/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "NexCraft User",
      email: "person@example.com",
      password: "weak",
      otp: "123456",
    }),
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).message, /12 characters/);
});

test("SMTP preflight reports missing backend settings without network or email activity", async () => {
  const result = await verifyEmailTransport();
  assert.equal(result.configured, false);
  assert.equal(result.verified, false);
  assert.match(result.message, /SMTP_HOST/);
  assert.match(result.message, /EMAIL_FROM/);
  assert.equal(result.message.includes(process.env.SMTP_PASS || "__no_password__"), false);
});
