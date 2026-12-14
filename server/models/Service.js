import mongoose, { Schema } from "mongoose";

const serviceSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
      maxlength: [200, "Service title cannot exceed 200 characters"],
    },

    slug: {
      type: String,
      required: [true, "Service slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["web-development", "digital-marketing", "video-editing", "graphic-design"],
      required: [true, "Service category is required"],
    },

    shortTitle: {
      type: String,
      trim: true,
      maxlength: [100, "Short title cannot exceed 100 characters"],
    },

    description: {
      type: String,
      required: [true, "Service description is required"],
      trim: true,
    },

    overview: {
      type: String,
      trim: true,
    },

    details: {
      type: [String],
      default: [],
    },

    suitableFor: {
      type: [String],
      default: [],
    },

    icon: {
      type: String,
      default: "",
    },

    visual: {
      type: String,
      default: "design",
    },

    visualLabel: {
      type: String,
      default: "",
    },

    order: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    // Metadata
    metaTitle: {
      type: String,
      trim: true,
      maxlength: [160, "Meta title cannot exceed 160 characters"],
    },

    metaDescription: {
      type: String,
      trim: true,
      maxlength: [320, "Meta description cannot exceed 320 characters"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
// `slug` already gets an index from `unique: true`, so it is not repeated.
serviceSchema.index({ category: 1, isActive: 1 });

export const Service = mongoose.model("Service", serviceSchema);
export default Service;
