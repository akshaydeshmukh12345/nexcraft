import express from "express";
import {
  getDashboardStats,
  getRecentEnquiries,
  getEnquiryCountsByStatus,
  getProjectCounts,
  getTestimonialCounts,
  getFAQCounts,
} from "../controllers/admin.dashboard.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";

const router = express.Router();

// Every dashboard endpoint is admin-only.
router.use(protect, requirePermission(ADMIN_PERMISSIONS.dashboardRead));

// @route   GET /api/admin/dashboard/stats
router.route("/stats").get(getDashboardStats);

// @route   GET /api/admin/dashboard/enquiries/recent
router.route("/enquiries/recent").get(getRecentEnquiries);

// @route   GET /api/admin/dashboard/enquiries/status-counts
router.route("/enquiries/status-counts").get(getEnquiryCountsByStatus);

// @route   GET /api/admin/dashboard/projects/counts
router.route("/projects/counts").get(getProjectCounts);

// @route   GET /api/admin/dashboard/testimonials/counts
router.route("/testimonials/counts").get(getTestimonialCounts);

// @route   GET /api/admin/dashboard/faqs/counts
router.route("/faqs/counts").get(getFAQCounts);

export default router;
