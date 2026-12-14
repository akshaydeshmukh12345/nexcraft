import express from "express";
import {
  submitEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  addEnquiryNotes,
} from "../controllers/enquiry.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";
import { enquiryRateLimit } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

// Public: Submit new enquiry
router.route("/").post(enquiryRateLimit, submitEnquiry);

// Private (Admin): Get all enquiries with filtering
router.route("/").get(protect, requirePermission(ADMIN_PERMISSIONS.enquiriesRead), getEnquiries);

// Private (Admin): Get single enquiry by ID
router.route("/:id").get(protect, requirePermission(ADMIN_PERMISSIONS.enquiriesRead), getEnquiryById);

// Private (Admin): Update enquiry status
router.route("/:id/status").patch(protect, requirePermission(ADMIN_PERMISSIONS.enquiriesUpdate), updateEnquiryStatus);

// Private (Admin): Add admin notes
router.route("/:id/notes").patch(protect, requirePermission(ADMIN_PERMISSIONS.enquiriesUpdate), addEnquiryNotes);

export default router;
