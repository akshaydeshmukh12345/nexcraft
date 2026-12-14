import express from "express";

import { listAdminAccounts, updateAdminAccount } from "../controllers/admin.accounts.controller.js";
import { protect, requirePermission } from "../middleware/auth.middleware.js";
import { ADMIN_PERMISSIONS } from "../config/admin-permissions.js";

const router = express.Router();

router.use(protect, requirePermission(ADMIN_PERMISSIONS.accountsManage));
router.route("/").get(listAdminAccounts);
router.route("/:id").patch(updateAdminAccount);

export default router;
