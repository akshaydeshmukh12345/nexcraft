import mongoose, { Schema } from "mongoose";

const portfolioProjectSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: [200, "Project title cannot exceed 200 characters"],
    },

    slug: {
      type: String,
      required: [true, "Project slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    category: {
      type: String,
      trim: true,
    },

    client: {
      type: String,
      trim: true,
      maxlength: [200, "Client name cannot exceed 200 characters"],
    },

    tagline: {
      type: String,
      trim: true,
    },

    // Project description
    description: {
      type: String,
      trim: true,
    },

    // Project goals
    goals: {
      type: [String],
      default: [],
    },

    // Target audience
    targetAudience: {
      type: String,
      trim: true,
    },

    // Timeline
    timeline: {
      type: String,
      trim: true,
    },

    // Budget
    budget: {
      type: String,
      trim: true,
    },

    // Technologies used
    technologies: {
      type: [String],
      default: [],
    },

    // Services involved
    services: {
      type: [Schema.Types.ObjectId],
      ref: "Service",
      default: [],
    },

    // Visual/assets
    heroImage: {
      type: String, // URL to hero/image
      default: "",
    },

    processImages: {
      type: [String], // Array of image URLs
      default: [],
    },

    // Case study
    caseStudy: {
      type: String,
      trim: true,
    },

    // Status
    isPublished: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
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
portfolioProjectSchema.index({ category: 1, isPublished: 1 });
portfolioProjectSchema.index({ isPublished: 1, createdAt: -1 });

export const PortfolioProject = mongoose.model(
  "PortfolioProject",
  portfolioProjectSchema
);
export default PortfolioProject;
