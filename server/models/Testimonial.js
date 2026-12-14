import mongoose, { Schema } from "mongoose";

const testimonialSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Testimonial author name is required"],
      trim: true,
      maxlength: [200, "Name cannot exceed 200 characters"],
    },

    title: {
      type: String,
      trim: true,
    },

    company: {
      type: String,
      trim: true,
    },

    content: {
      type: String,
      required: [true, "Testimonial content is required"],
    },

    rating: {
      type: Number,
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating must be at most 5"],
      default: 5,
    },

    // Project reference (optional)
    project: {
      type: Schema.Types.ObjectId,
      ref: "PortfolioProject",
    },

    // Status
    isPublished: {
      type: Boolean,
      default: true,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
testimonialSchema.index({ isPublished: 1, createdAt: -1 });

export const Testimonial = mongoose.model("Testimonial", testimonialSchema);
export default Testimonial;
