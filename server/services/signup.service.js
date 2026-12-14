import { createHmac, randomInt, randomUUID, timingSafeEqual } from "node:crypto";

import ApiError from "../utils/ApiError.js";

const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_RESEND_COOLDOWN_MS = 60 * 1000;
const OTP_SEND_WINDOW_MS = 60 * 60 * 1000;
const OTP_SEND_LIMIT = 3;
const OTP_ATTEMPT_LIMIT = 5;

function hashOtp(email, otp) {
  const key = process.env.OTP_HASH_SECRET || process.env.JWT_SECRET;
  return createHmac("sha256", key).update(`${email}:${otp}`).digest("hex");
}

function matchesHash(expectedHash, email, otp) {
  if (typeof expectedHash !== "string") return false;
  const expected = Buffer.from(expectedHash, "hex");
  const actual = Buffer.from(hashOtp(email, otp), "hex");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function sendSignupOtp({ OtpModel, email, sendEmail, now = new Date() }) {
  const current = await OtpModel.findOne({ email }).select("+claimId");
  if (current?.claimId) {
    throw ApiError.tooManyRequests("A registration is already being processed for this email");
  }
  if (current?.lastSentAt && now - current.lastSentAt < OTP_RESEND_COOLDOWN_MS) {
    throw ApiError.tooManyRequests("Please wait before requesting another code");
  }

  const windowIsCurrent =
    current?.sendWindowStartedAt &&
    now - current.sendWindowStartedAt < OTP_SEND_WINDOW_MS;
  if (windowIsCurrent && current.sendsInWindow >= OTP_SEND_LIMIT) {
    throw ApiError.tooManyRequests("Too many verification codes requested. Try again later");
  }

  const otp = String(randomInt(100000, 1000000));
  const expiresAt = new Date(now.getTime() + OTP_TTL_MS);
  const windowStart = windowIsCurrent ? current.sendWindowStartedAt : now;
  const sendsInWindow = windowIsCurrent ? (current.sendsInWindow || 0) + 1 : 1;

  let otpRecord;
  if (current) {
    otpRecord = await OtpModel.findOneAndUpdate(
      {
        _id: current._id,
        lastSentAt: current.lastSentAt,
        sendWindowStartedAt: current.sendWindowStartedAt,
        sendsInWindow: current.sendsInWindow,
        claimId: { $exists: false },
      },
      {
        $set: {
          otpHash: hashOtp(email, otp),
          expiresAt,
          lastSentAt: now,
          sendWindowStartedAt: windowStart,
          sendsInWindow,
          attempts: 0,
          usedAt: null,
        },
      },
      { new: true },
    );
    if (!otpRecord) {
      throw ApiError.tooManyRequests("Please wait before requesting another code");
    }
  } else {
    try {
      otpRecord = await OtpModel.create({
        email,
        otpHash: hashOtp(email, otp),
        expiresAt,
        lastSentAt: now,
        sendWindowStartedAt: windowStart,
        sendsInWindow,
        attempts: 0,
        usedAt: null,
      });
    } catch (error) {
      if (error.code === 11000) {
        throw ApiError.tooManyRequests("Please wait before requesting another code");
      }
      throw error;
    }
  }

  const delivery = await sendEmail({ email, otp, expiresAt });
  if (!delivery.sent) {
    await OtpModel.updateOne(
      { _id: otpRecord._id, otpHash: hashOtp(email, otp) },
      { $unset: { otpHash: 1 }, $set: { expiresAt: now } },
    );
    throw new ApiError(
      503,
      delivery.message || "Unable to send the verification email. Check the SMTP configuration.",
    );
  }

  return {
    message: "If this address can receive email, a verification code has been sent.",
    expiresAt,
    resendAfter: new Date(now.getTime() + OTP_RESEND_COOLDOWN_MS),
  };
}

async function releaseOtpClaim(OtpModel, otpRecord, claimId) {
  await OtpModel.updateOne(
    { _id: otpRecord._id, claimId },
    { $unset: { claimId: 1 } },
  );
}

async function consumeOtp(OtpModel, otpRecord, claimId) {
  return OtpModel.findOneAndUpdate(
    { _id: otpRecord._id, claimId },
    {
      $set: { usedAt: new Date() },
      $unset: { claimId: 1, otpHash: 1 },
    },
    { new: true },
  );
}

export async function registerWithVerifiedOtp({
  OtpModel,
  AdminModel,
  name,
  email,
  password,
  otp,
  now = new Date(),
}) {
  const record = await OtpModel.findOne({
    email,
    expiresAt: { $gt: now },
    usedAt: null,
    attempts: { $lt: OTP_ATTEMPT_LIMIT },
    claimId: { $exists: false },
  }).select("+otpHash");

  if (!record || !matchesHash(record.otpHash, email, otp)) {
    if (record) {
      await OtpModel.updateOne(
        {
          _id: record._id,
          expiresAt: { $gt: now },
          usedAt: null,
          attempts: { $lt: OTP_ATTEMPT_LIMIT },
          claimId: { $exists: false },
        },
        { $inc: { attempts: 1 } },
      );
    }
    throw ApiError.badRequest("Verification code is invalid, expired, or already used");
  }

  const claimId = randomUUID();
  const claimed = await OtpModel.findOneAndUpdate(
    {
      _id: record._id,
      otpHash: record.otpHash,
      expiresAt: { $gt: now },
      usedAt: null,
      attempts: { $lt: OTP_ATTEMPT_LIMIT },
      claimId: { $exists: false },
    },
    { $set: { claimId } },
    { new: true },
  );

  if (!claimed) {
    throw ApiError.badRequest("Verification code is invalid, expired, or already used");
  }

  if (await AdminModel.exists({ email })) {
    await consumeOtp(OtpModel, claimed, claimId);
    throw ApiError.conflict("An account with this email already exists");
  }

  let adminUser;
  try {
    [adminUser] = await AdminModel.create([
      { name, email, password, role: "admin", status: "pending" },
    ]);
  } catch (error) {
    if (error.code === 11000) {
      await consumeOtp(OtpModel, claimed, claimId);
      throw ApiError.conflict("An account with this email already exists");
    }
    if (error.name === "ValidationError") {
      await releaseOtpClaim(OtpModel, claimed, claimId);
    }
    // Keep the claim on uncertain failures so an OTP cannot create two accounts.
    throw error;
  }

  const consumed = await consumeOtp(OtpModel, claimed, claimId);
  if (!consumed) {
    throw new ApiError(503, "Account created, but code finalization failed");
  }

  return adminUser;
}
