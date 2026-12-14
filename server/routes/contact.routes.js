import express from "express";
import {
  submitContact,
  getContacts,
  getContactById,
  updateContactStatus,
} from "../controllers/contact.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";
import { contactRateLimit } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

// Public: Submit contact form
router.route("/").post(contactRateLimit, submitContact);

// Private (Admin): Get all contact messages
router.route("/").get(protect, requirePermission(ADMIN_PERMISSIONS.contactsRead), getContacts);

// Private (Admin): Get single contact message
router.route("/:id").get(protect, requirePermission(ADMIN_PERMISSIONS.contactsRead), getContactById);

// Private (Admin): Update contact status
router.route("/:id/status").patch(protect, requirePermission(ADMIN_PERMISSIONS.contactsUpdate), updateContactStatus);

export default router;
