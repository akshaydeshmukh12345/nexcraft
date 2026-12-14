import PortfolioProject from "../models/PortfolioProject.js";
import Testimonial from "../models/Testimonial.js";
import FAQ from "../models/FAQ.js";
import Service from "../models/Service.js";
import asyncHandler from "../utils/asyncHandler.js";
import { buildCaseInsensitiveSearch, pickAllowed, safeString } from "../utils/query.js";
import { getPagination, paginationFields } from "../utils/pagination.js";

function sendList(res, items, total, page, limit) {
  res.status(200).json({
    success: true,
    count: items.length,
    ...paginationFields(total, page, limit),
    data: items,
  });
}

// @desc    List every portfolio project, including drafts
// @route   GET /api/admin/portfolio
// @access  Private (Admin)
export const getAdminPortfolio = asyncHandler(async (req, res) => {
  const filter = {};
  const state = pickAllowed(req.query.state, ["draft", "published"]);
  const category = safeString(req.query.category);

  if (state) {
    filter.isPublished = state === "published";
  }

  if (category) {
    filter.category = category;
  }

  const searchConditions = buildCaseInsensitiveSearch(req.query.search, [
    "title",
    "tagline",
    "client",
    "slug",
  ]);

  if (searchConditions) {
    filter.$or = searchConditions;
  }

  const { page, limit, skip } = getPagination(req.query);

  const [projects, total] = await Promise.all([
    PortfolioProject.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-__v"),
    PortfolioProject.countDocuments(filter),
  ]);

  sendList(res, projects, total, page, limit);
});

// @desc    List every testimonial, including hidden ones
// @route   GET /api/admin/testimonials
// @access  Private (Admin)
export const getAdminTestimonials = asyncHandler(async (req, res) => {
  const filter = {};
  const state = pickAllowed(req.query.state, ["hidden", "published"]);

  if (state) {
    filter.isPublished = state === "published";
  }

  const searchConditions = buildCaseInsensitiveSearch(req.query.search, [
    "name",
    "company",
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

  sendList(res, testimonials, total, page, limit);
});

// @desc    List every FAQ, including inactive ones
// @route   GET /api/admin/faqs
// @access  Private (Admin)
export const getAdminFAQs = asyncHandler(async (req, res) => {
  const filter = {};
  const state = pickAllowed(req.query.state, ["active", "inactive"]);
  const category = safeString(req.query.category);

  if (state) {
    filter.isActive = state === "active";
  }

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

  sendList(res, faqs, total, page, limit);
});

// @desc    List every service, including deactivated ones
// @route   GET /api/admin/services
// @access  Private (Admin)
export const getAdminServices = asyncHandler(async (req, res) => {
  const filter = {};
  const state = pickAllowed(req.query.state, ["active", "inactive"]);
  const category = safeString(req.query.category);

  if (state) {
    filter.isActive = state === "active";
  }

  if (category) {
    filter.category = category;
  }

  const { page, limit, skip } = getPagination(req.query);

  const [services, total] = await Promise.all([
    Service.find(filter)
      .sort({ order: 1, title: 1 })
      .skip(skip)
      .limit(limit)
      .select("-__v"),
    Service.countDocuments(filter),
  ]);

  sendList(res, services, total, page, limit);
});
