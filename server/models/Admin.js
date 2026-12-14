import mongoose, { Schema } from "mongoose";
import bcryptjs from "bcryptjs";

const adminSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Admin name is required"],
      trim: true,
      maxlength: [100, "Admin name cannot exceed 100 characters"],
    },

    email: {
      type: String,
      required: [true, "Admin email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Please provide a valid email"],
    },

    password: {
      type: String,
      required: [true, "Admin password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false, // Don't return password by default
    },

    role: {
      type: String,
      enum: ["superadmin", "admin"],
      default: "admin",
    },

    // Existing records default to active. Public OTP registrations are created pending.
    status: {
      type: String,
      enum: ["pending", "active", "disabled"],
      default: "active",
    },

    // Serializes concurrent superadmin access changes inside MongoDB transactions.
    accountMutationVersion: {
      type: Number,
      default: 0,
      select: false,
    },

    // Password reset token (temporary, not stored long-term)
    resetPasswordToken: {
      type: String,
      select: false,
    },

    resetPasswordExpires: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Hash on save unless the value is already a bcrypt hash (seed scripts may pre-hash).
adminSchema.pre("save", async function hashPassword() {
  if (!this.isModified("password")) {
    return;
  }

  if (/^\$2[aby]\$/.test(this.password)) {
    return;
  }

  this.password = await bcryptjs.hash(this.password, 10);
});

adminSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcryptjs.compare(candidate, this.password);
};

// The unique email field already creates the index.

export const Admin = mongoose.model("Admin", adminSchema);
export default Admin;
