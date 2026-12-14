import express from "express";
import {
  getServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
} from "../controllers/service.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";

const router = express.Router();

// Public: Get all services
router.route("/").get(getServices);

// Public: Get single service by slug
router.route("/:slug").get(getServiceBySlug);

// Private (Admin): Create service
router.route("/").post(protect, requirePermission(ADMIN_PERMISSIONS.contentWrite), createService);

// Private (Admin): Update service
router.route("/:id").patch(protect, requirePermission(ADMIN_PERMISSIONS.contentWrite), updateService);

// Private (Admin): Delete/deactivate service
router.route("/:id").delete(protect, requirePermission(ADMIN_PERMISSIONS.contentDelete), deleteService);

export default router;
