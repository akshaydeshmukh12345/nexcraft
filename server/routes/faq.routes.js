import express from "express";
import {
  getFAQs,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  toggleFAQActive,
} from "../controllers/faq.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";

const router = express.Router();

// Public: Get all FAQs
router.route("/").get(getFAQs);

// Private (Admin): Create FAQ
router.route("/").post(protect, requirePermission(ADMIN_PERMISSIONS.contentWrite), createFAQ);

// Private (Admin): Update FAQ
router.route("/:id").patch(protect, requirePermission(ADMIN_PERMISSIONS.contentWrite), updateFAQ);

// Private (Admin): Delete FAQ
router.route("/:id").delete(protect, requirePermission(ADMIN_PERMISSIONS.contentDelete), deleteFAQ);

// Private (Admin): Toggle active status
router.route("/:id/toggle").patch(protect, requirePermission(ADMIN_PERMISSIONS.contentPublish), toggleFAQActive);

export default router;
