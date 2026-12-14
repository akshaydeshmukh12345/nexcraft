import express from "express";

import {
  getAdminPortfolio,
  getAdminTestimonials,
  getAdminFAQs,
  getAdminServices,
} from "../controllers/admin.content.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";

const router = express.Router();

// Every content read is admin-only and includes drafts/hidden records.
router.use(protect, requirePermission(ADMIN_PERMISSIONS.contentRead));

router.get("/portfolio", getAdminPortfolio);
router.get("/testimonials", getAdminTestimonials);
router.get("/faqs", getAdminFAQs);
router.get("/services", getAdminServices);

export default router;
