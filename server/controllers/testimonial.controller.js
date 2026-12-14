import Testimonial from "../models/Testimonial.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  validateTestimonialCreate,
  validateTestimonialUpdate,
} from "../validators/content.validator.js";
import { buildCaseInsensitiveSearch } from "../utils/query.js";
import { getPagination, paginationFields } from "../utils/pagination.js";

// @desc    Get all published testimonials
// @route   GET /api/testimonials
// @access  Public
export const getTestimonials = asyncHandler(async (req, res) => {
  // Hidden testimonials are admin-only now (see /api/admin/testimonials).
  const filter = { isPublished: true };

  const searchConditions = buildCaseInsensitiveSearch(req.query.search, [
    "name",
    "content",
  ]);

  if (searchConditions) {
    filter.$or = searchConditions;
  }

  const { page, limit, skip } = getPagination(req.query);

  const [testimonials, total] = await Promise.all([
    Testimonial.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-__v"),
    Testimonial.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: testimonials.length,
    ...paginationFields(total, page, limit),
    data: testimonials,
  });
});

// @desc    Create testimonial (Admin)
// @route   POST /api/testimonials
// @access  Private (Admin)
export const createTestimonial = asyncHandler(async (req, res) => {
  const payload = validateTestimonialCreate(req.body);

  const testimonial = new Testimonial({
    ...payload,
    isPublished: true,
  });

  const savedTestimonial = await testimonial.save();

  res.status(201).json({
    success: true,
    data: savedTestimonial,
    message: "Testimonial created successfully",
  });
});

// @desc    Update testimonial
// @route   PATCH /api/testimonials/:id
// @access  Private (Admin)
export const updateTestimonial = asyncHandler(async (req, res) => {
  const payload = validateTestimonialUpdate(req.body);

  const testimonial = await Testimonial.findByIdAndUpdate(
    req.params.id,
    payload,
    { new: true, runValidators: true },
  ).select("-__v");

  if (!testimonial) {
    res.status(404);
    throw new Error("Testimonial not found");
  }

  res.status(200).json({
    success: true,
    data: testimonial,
    message: "Testimonial updated successfully",
  });
});

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
// @access  Private (Admin)
export const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);

  if (!testimonial) {
    res.status(404);
    throw new Error("Testimonial not found");
  }

  res.status(200).json({
    success: true,
    data: {},
    message: "Testimonial deleted successfully",
  });
});

// @desc    Toggle testimonial publish status
// @route   PATCH /api/testimonials/:id/publish
// @access  Private (Admin)
export const toggleTestimonialPublish = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);

  if (!testimonial) {
    res.status(404);
    throw new Error("Testimonial not found");
  }

  testimonial.isPublished = !testimonial.isPublished;
  await testimonial.save();

  res.status(200).json({
    success: true,
    data: { isPublished: testimonial.isPublished },
    message: `Testimonial ${testimonial.isPublished ? "published" : "unpublished"} successfully`,
  });
});
