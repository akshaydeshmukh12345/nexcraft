import mongoose, { Schema } from "mongoose";

const faqSchema = new Schema(
  {
    question: {
      type: String,
      required: [true, "FAQ question is required"],
      trim: true,
    },

    answer: {
      type: String,
      required: [true, "FAQ answer is required"],
      trim: true,
    },

    category: {
      type: String,
      trim: true,
    },

    order: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
faqSchema.index({ isActive: 1, order: 1 });
faqSchema.index({ category: 1, isActive: 1 });

export const FAQ = mongoose.model("FAQ", faqSchema);
export default FAQ;
