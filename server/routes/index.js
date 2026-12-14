import { Router } from "express";

import enquiryRoutes from "./enquiry.routes.js";
import contactRoutes from "./contact.routes.js";
import serviceRoutes from "./service.routes.js";
import portfolioRoutes from "./portfolio.routes.js";
import testimonialRoutes from "./testimonial.routes.js";
import faqRoutes from "./faq.routes.js";
import adminAuthRoutes from "./admin.auth.routes.js";
import adminDashboardRoutes from "./admin.dashboard.routes.js";
import adminContentRoutes from "./admin.content.routes.js";
import adminAccountsRoutes from "./admin.accounts.routes.js";

const router = Router();

// Health check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date(),
  });
});

router.use("/enquiries", enquiryRoutes);
router.use("/contact", contactRoutes);
router.use("/services", serviceRoutes);
router.use("/portfolio", portfolioRoutes);
router.use("/testimonials", testimonialRoutes);
router.use("/faqs", faqRoutes);
router.use("/admin/auth", adminAuthRoutes);
router.use("/admin/dashboard", adminDashboardRoutes);
router.use("/admin/accounts", adminAccountsRoutes);
router.use("/admin", adminContentRoutes);

export default router;
