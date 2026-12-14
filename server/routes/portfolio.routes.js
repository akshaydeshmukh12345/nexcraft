import express from "express";
import {
  getPortfolio,
  getPortfolioBySlug,
  createPortfolio,
  updatePortfolio,
  togglePublish,
} from "../controllers/portfolio.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";

const router = express.Router();

// Public: Get all portfolio projects
router.route("/").get(getPortfolio);

// Public: Get single portfolio by slug
router.route("/:slug").get(getPortfolioBySlug);

// Private (Admin): Create portfolio project
router.route("/").post(protect, requirePermission(ADMIN_PERMISSIONS.contentWrite), createPortfolio);

// Private (Admin): Update portfolio project
router.route("/:id").patch(protect, requirePermission(ADMIN_PERMISSIONS.contentWrite), updatePortfolio);

// Private (Admin): Toggle publish status
router.route("/:id/publish").patch(protect, requirePermission(ADMIN_PERMISSIONS.contentPublish), togglePublish);

export default router;
