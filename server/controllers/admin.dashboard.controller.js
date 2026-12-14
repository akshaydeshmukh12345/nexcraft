import asyncHandler from "../utils/asyncHandler.js";
import Enquiry from "../models/Enquiry.js";
import ContactMessage from "../models/ContactMessage.js";
import PortfolioProject from "../models/PortfolioProject.js";
import Testimonial from "../models/Testimonial.js";
import FAQ from "../models/FAQ.js";

const TREND_DAYS = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

function buildTrendWindow() {
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (TREND_DAYS - 1));

  const days = [];

  for (let index = 0; index < TREND_DAYS; index += 1) {
    const date = new Date(start.getTime() + index * DAY_MS);
    days.push({ date: date.toISOString().slice(0, 10), enquiries: 0, contacts: 0 });
  }

  return { start, days };
}

function dailyCounts(pipeline) {
  return pipeline.map((row) => [row._id, row.count]);
}

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard/stats
// @access  Private (Admin)
export const getDashboardStats = asyncHandler(async (req, res) => {
  const trendWindow = buildTrendWindow();

  const [
    totalEnquiries,
    enquiryStatusGroups,
    totalProjects,
    publishedProjects,
    totalTestimonials,
    publishedTestimonials,
    totalFAQs,
    activeFAQs,
    totalContacts,
    newContacts,
    recentEnquiries,
    recentContacts,
    enquiryTrendRows,
    contactTrendRows,
  ] = await Promise.all([
    Enquiry.countDocuments({}),

    Enquiry.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),

    PortfolioProject.countDocuments({}),
    PortfolioProject.countDocuments({ isPublished: true }),

    Testimonial.countDocuments({}),
    Testimonial.countDocuments({ isPublished: true }),

    FAQ.countDocuments({}),
    FAQ.countDocuments({ isActive: true }),

    ContactMessage.countDocuments({}),
    ContactMessage.countDocuments({ status: "new" }),

    Enquiry.find(
      {},
      { referenceId: 1, clientName: 1, email: 1, status: 1, createdAt: 1 },
    )
      .sort({ createdAt: -1 })
      .limit(10),

    ContactMessage.find({}, { name: 1, email: 1, subject: 1, status: 1, createdAt: 1 })
      .sort({ createdAt: -1 })
      .limit(5),

    Enquiry.aggregate([
      { $match: { createdAt: { $gte: trendWindow.start } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
    ]),

    ContactMessage.aggregate([
      { $match: { createdAt: { $gte: trendWindow.start } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  const statusCounts = {
    new: 0,
    contacted: 0,
    qualified: 0,
    proposal: 0,
    won: 0,
    lost: 0,
  };

  enquiryStatusGroups.forEach((group) => {
    const status = group._id || "new";

    if (statusCounts[status] !== undefined) {
      statusCounts[status] = group.count;
    }
  });

  const trendByDate = new Map(
    trendWindow.days.map((day) => [day.date, { ...day }]),
  );

  for (const [date, count] of dailyCounts(enquiryTrendRows)) {
    if (trendByDate.has(date)) {
      trendByDate.get(date).enquiries = count;
    }
  }

  for (const [date, count] of dailyCounts(contactTrendRows)) {
    if (trendByDate.has(date)) {
      trendByDate.get(date).contacts = count;
    }
  }

  res.status(200).json({
    success: true,
    data: {
      totalEnquiries,
      enquiriesByStatus: statusCounts,
      totalProjects,
      publishedProjects,
      totalTestimonials,
      publishedTestimonials,
      totalFAQs,
      activeFAQs,
      totalContacts,
      newContacts,
      newEnquiries: statusCounts.new,
      wonEnquiries: statusCounts.won,
      enquiryTrend: Array.from(trendByDate.values()),
      recentEnquiries,
      recentContacts,
    },
  });
});

// @desc    Get recent enquiries
// @route   GET /api/admin/dashboard/enquiries/recent
// @access  Private (Admin)
export const getRecentEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find({})
    .sort({ createdAt: -1 })
    .limit(10)
    .select("referenceId clientName email status createdAt");

  res.status(200).json({
    success: true,
    count: enquiries.length,
    data: enquiries,
  });
});

// @desc    Get enquiry counts by status
// @route   GET /api/admin/dashboard/enquiries/status-counts
// @access  Private (Admin)
export const getEnquiryCountsByStatus = asyncHandler(async (req, res) => {
  const statusCounts = await Enquiry.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const result = {
    new: 0,
    contacted: 0,
    qualified: 0,
    proposal: 0,
    won: 0,
    lost: 0,
  };

  statusCounts.forEach((item) => {
    if (item._id in result) {
      result[item._id] = item.count;
    }
  });

  res.status(200).json({
    success: true,
    data: result,
  });
});

// @desc    Get project counts
// @route   GET /api/admin/dashboard/projects/counts
// @access  Private (Admin)
export const getProjectCounts = asyncHandler(async (req, res) => {
  const counts = await PortfolioProject.aggregate([
    {
      $group: {
        _id: "$category",
        count: { $sum: 1 },
        published: {
          $sum: { $cond: [{ $eq: ["$isPublished", true] }, 1, 0] },
        },
      },
    },
  ]);

  res.status(200).json({
    success: true,
    data: counts,
  });
});

// @desc    Get testimonial counts
// @route   GET /api/admin/dashboard/testimonials/counts
// @access  Private (Admin)
export const getTestimonialCounts = asyncHandler(async (req, res) => {
  const counts = await Testimonial.aggregate([
    { $group: { _id: "$isPublished", count: { $sum: 1 } } },
  ]);

  res.status(200).json({
    success: true,
    data: counts,
  });
});

// @desc    Get FAQ counts
// @route   GET /api/admin/dashboard/faqs/counts
// @access  Private (Admin)
export const getFAQCounts = asyncHandler(async (req, res) => {
  const counts = await FAQ.aggregate([
    { $group: { _id: "$isActive", count: { $sum: 1 } } },
  ]);

  res.status(200).json({
    success: true,
    data: counts,
  });
});
