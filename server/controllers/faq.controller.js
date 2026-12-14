import FAQ from "../models/FAQ.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  validateFaqCreate,
  validateFaqUpdate,
} from "../validators/content.validator.js";
import { buildCaseInsensitiveSearch, safeString } from "../utils/query.js";
import { getPagination, paginationFields } from "../utils/pagination.js";

// @desc    Get all active FAQs
// @route   GET /api/faqs
// @access  Public
export const getFAQs = asyncHandler(async (req, res) => {
  // Inactive FAQs are admin-only now (see /api/admin/faqs).
  const filter = { isActive: true };
  const category = safeString(req.query.category);

  if (category) {
    filter.category = category;
  }

  const searchConditions = buildCaseInsensitiveSearch(req.query.search, [
    "question",
    "answer",
  ]);

  if (searchConditions) {
    filter.$or = searchConditions;
  }

  const { page, limit, skip } = getPagination(req.query);

  const [faqs, total] = await Promise.all([
    FAQ.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-__v"),
    FAQ.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: faqs.length,
    ...paginationFields(total, page, limit),
    data: faqs,
  });
});

// @desc    Create FAQ (Admin)
// @route   POST /api/faqs
// @access  Private (Admin)
export const createFAQ = asyncHandler(async (req, res) => {
  const payload = validateFaqCreate(req.body);

  const faq = new FAQ({
    ...payload,
    isActive: true,
  });

  const savedFAQ = await faq.save();

  res.status(201).json({
    success: true,
    data: savedFAQ,
    message: "FAQ created successfully",
  });
});

// @desc    Update FAQ
// @route   PATCH /api/faqs/:id
// @access  Private (Admin)
export const updateFAQ = asyncHandler(async (req, res) => {
  const payload = validateFaqUpdate(req.body);

  const faq = await FAQ.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  }).select("-__v");

  if (!faq) {
    res.status(404);
    throw new Error("FAQ not found");
  }

  res.status(200).json({
    success: true,
    data: faq,
    message: "FAQ updated successfully",
  });
});

// @desc    Delete FAQ
// @route   DELETE /api/faqs/:id
// @access  Private (Admin)
export const deleteFAQ = asyncHandler(async (req, res) => {
  const faq = await FAQ.findByIdAndDelete(req.params.id);

  if (!faq) {
    res.status(404);
    throw new Error("FAQ not found");
  }

  res.status(200).json({
    success: true,
    data: {},
    message: "FAQ deleted successfully",
  });
});

// @desc    Toggle FAQ active status
// @route   PATCH /api/faqs/:id/toggle
// @access  Private (Admin)
export const toggleFAQActive = asyncHandler(async (req, res) => {
  const faq = await FAQ.findById(req.params.id);

  if (!faq) {
    res.status(404);
    throw new Error("FAQ not found");
  }

  faq.isActive = !faq.isActive;
  await faq.save();

  res.status(200).json({
    success: true,
    data: { isActive: faq.isActive },
    message: `FAQ ${faq.isActive ? "activated" : "deactivated"} successfully`,
  });
});
