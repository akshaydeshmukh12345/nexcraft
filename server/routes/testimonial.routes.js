import express from "express";
import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  toggleTestimonialPublish,
} from "../controllers/testimonial.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";

const router = express.Router();

// Public: Get all testimonials
router.route("/").get(getTestimonials);

// Private (Admin): Create testimonial
router.route("/").post(protect, requirePermission(ADMIN_PERMISSIONS.contentWrite), createTestimonial);

// Private (Admin): Update testimonial
router.route("/:id").patch(protect, requirePermission(ADMIN_PERMISSIONS.contentWrite), updateTestimonial);

// Private (Admin): Delete testimonial
router.route("/:id").delete(protect, requirePermission(ADMIN_PERMISSIONS.contentDelete), deleteTestimonial);

// Private (Admin): Toggle publish status
router.route("/:id/publish").patch(protect, requirePermission(ADMIN_PERMISSIONS.contentPublish), toggleTestimonialPublish);

export default router;
