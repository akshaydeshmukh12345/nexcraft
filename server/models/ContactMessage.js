import mongoose, { Schema } from "mongoose";

const contactMessageSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Please provide a valid email"],
    },

    phone: {
      type: String,
      trim: true,
      validate: {
        validator: function (v) {
          return /^[\+]?[0-9]{10,15}$/.test(v) || v === "";
        },
        message: "Please provide a valid phone number (10-15 digits)",
      },
    },

    company: {
      type: String,
      trim: true,
      maxlength: [150, "Company name cannot exceed 150 characters"],
    },

    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      maxlength: [200, "Subject cannot exceed 200 characters"],
    },

    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
    },

    // Status tracking
    status: {
      type: String,
      enum: ["new", "read", "replied", "closed"],
      default: "new",
    },

    // Associated enquiry (optional - link to enquiry if follows up)
    associatedEnquiry: {
      type: Schema.Types.ObjectId,
      ref: "Enquiry",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
contactMessageSchema.index({ status: 1, createdAt: -1 });

export const ContactMessage = mongoose.model("ContactMessage", contactMessageSchema);
export default ContactMessage;
