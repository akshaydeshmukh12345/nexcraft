import mongoose, { Schema } from "mongoose";

const enquirySchema = new Schema(
  {
    // Unique reference ID generated automatically
    referenceId: {
      type: String,
      unique: true,
      sparse: true,
    },

    // Client information
    clientName: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
      maxlength: [100, "Client name cannot exceed 100 characters"],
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

    // Selected services (array of service IDs or categories)
    selectedServices: [
      {
        type: Schema.Types.ObjectId,
        ref: "Service",
      },
    ],

    // Project description
    projectDescription: {
      type: String,
      trim: true,
      maxlength: [2000, "Project description cannot exceed 2000 characters"],
    },

    // Project goals
    projectGoals: {
      type: String,
      trim: true,
      maxlength: [2000, "Project goals cannot exceed 2000 characters"],
    },

    // Target audience
    targetAudience: {
      type: String,
      trim: true,
      maxlength: [200, "Target audience cannot exceed 200 characters"],
    },

    // Budget information
    budget: {
      type: String,
      trim: true,
      maxlength: [100, "Budget information cannot exceed 100 characters"],
    },

    // Timeline
    timeline: {
      type: String,
      trim: true,
      maxlength: [100, "Timeline cannot exceed 100 characters"],
    },

    // Reference URLs
    referenceUrls: {
      type: [String],
      default: [],
      validate: {
        validator: function (v) {
          return v.length <= 10;
        },
        message: "Maximum 10 reference URLs allowed",
      },
    },

    // Additional notes
    additionalNotes: {
      type: String,
      trim: true,
      maxlength: [1000, "Additional notes cannot exceed 1000 characters"],
    },

    // Privacy consent
    privacyConsent: {
      type: Boolean,
      required: true,
      default: false,
    },

    // Status workflow
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "proposal", "won", "lost"],
      default: "new",
    },

    // Admin notes
    adminNotes: {
      type: String,
      trim: true,
      maxlength: [1000, "Admin notes cannot exceed 1000 characters"],
      default: "",
    },

    // Owner info: set once an admin picks the enquiry up.
    // Public submissions arrive without an owner, so this cannot be required.
    owner: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Generate unique reference ID before saving
enquirySchema.pre("save", async function (next) {
  if (!this.referenceId) {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    this.referenceId = `NC-${timestamp}${random.toUpperCase()}`;
  }
  next();
});

// Indexes for common queries.
// referenceId already gets an index from `unique: true`, so it is not repeated.
enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ email: 1 });

export const Enquiry = mongoose.model("Enquiry", enquirySchema);
export default Enquiry;
