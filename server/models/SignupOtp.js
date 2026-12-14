import mongoose, { Schema } from "mongoose";

const signupOtpSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },
    otpHash: { type: String, select: false },
    expiresAt: { type: Date, default: new Date(0), index: true },
    lastSentAt: { type: Date, default: new Date(0) },
    sendWindowStartedAt: { type: Date, default: new Date(0) },
    sendsInWindow: { type: Number, default: 0 },
    attempts: { type: Number, default: 0 },
    usedAt: { type: Date, default: null },
    claimId: { type: String, select: false },
  },
  { timestamps: true },
);

export const SignupOtp = mongoose.model("SignupOtp", signupOtpSchema);
export default SignupOtp;
