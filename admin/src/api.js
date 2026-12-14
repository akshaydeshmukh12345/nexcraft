import apiClient from "./lib/apiClient";

function errorMessage(error, fallback) {
  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    fallback
  );
}

async function request(promise, fallback) {
  try {
    const response = await promise;
    return response.data;
  } catch (error) {
    throw new Error(errorMessage(error, fallback));
  }
}

// Drops empty query values so URLs stay clean.
function query(params = {}) {
  const clean = {};

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      clean[key] = value;
    }
  }

  return clean;
}

export const adminApi = {
  login: (credentials) =>
    request(
      apiClient.post("/api/admin/auth/login", credentials),
      "Unable to sign in.",
    ),

  sendSignupOtp: (payload) =>
    request(
      apiClient.post("/api/admin/auth/signup-otp", payload),
      "Unable to send the verification code.",
    ),

  register: (payload) =>
    request(
      apiClient.post("/api/admin/auth/register", payload),
      "Unable to create the account.",
    ),

  me: () =>
    request(apiClient.get("/api/admin/auth/me"), "Unable to load the admin profile."),

  logout: () =>
    request(apiClient.post("/api/admin/auth/logout"), "Unable to sign out."),

  accounts: () =>
    request(apiClient.get("/api/admin/accounts"), "Unable to load admin accounts."),

  updateAccount: (id, payload) =>
    request(
      apiClient.patch(`/api/admin/accounts/${id}`, payload),
      "Unable to update the admin account.",
    ),

  stats: () =>
    request(
      apiClient.get("/api/admin/dashboard/stats"),
      "Unable to load dashboard stats.",
    ),

  // Enquiries -------------------------------------------------------------
  enquiries: (params) =>
    request(
      apiClient.get("/api/enquiries", { params: query(params) }),
      "Unable to load enquiries.",
    ),

  enquiry: (id) =>
    request(
      apiClient.get(`/api/enquiries/${id}`),
      "Unable to load this enquiry.",
    ),

  updateEnquiryStatus: (id, status) =>
    request(
      apiClient.patch(`/api/enquiries/${id}/status`, { status }),
      "Unable to update the enquiry status.",
    ),

  addEnquiryNotes: (id, notes) =>
    request(
      apiClient.patch(`/api/enquiries/${id}/notes`, { notes }),
      "Unable to save the enquiry notes.",
    ),

  // Contacts --------------------------------------------------------------
  contacts: (params) =>
    request(
      apiClient.get("/api/contact", { params: query(params) }),
      "Unable to load contact messages.",
    ),

  updateContactStatus: (id, status) =>
    request(
      apiClient.patch(`/api/contact/${id}/status`, { status }),
      "Unable to update the contact status.",
    ),

  // Portfolio -------------------------------------------------------------
  portfolio: (params) =>
    request(
      apiClient.get("/api/admin/portfolio", { params: query(params) }),
      "Unable to load portfolio projects.",
    ),

  createPortfolio: (payload) =>
    request(apiClient.post("/api/portfolio", payload), "Unable to create the project."),

  updatePortfolio: (id, payload) =>
    request(
      apiClient.patch(`/api/portfolio/${id}`, payload),
      "Unable to update the project.",
    ),

  togglePortfolioPublish: (id) =>
    request(
      apiClient.patch(`/api/portfolio/${id}/publish`),
      "Unable to change the publish state.",
    ),

  // Testimonials ----------------------------------------------------------
  testimonials: (params) =>
    request(
      apiClient.get("/api/admin/testimonials", { params: query(params) }),
      "Unable to load testimonials.",
    ),

  createTestimonial: (payload) =>
    request(
      apiClient.post("/api/testimonials", payload),
      "Unable to create the testimonial.",
    ),

  updateTestimonial: (id, payload) =>
    request(
      apiClient.patch(`/api/testimonials/${id}`, payload),
      "Unable to update the testimonial.",
    ),

  toggleTestimonialPublish: (id) =>
    request(
      apiClient.patch(`/api/testimonials/${id}/publish`),
      "Unable to change the publish state.",
    ),

  deleteTestimonial: (id) =>
    request(
      apiClient.delete(`/api/testimonials/${id}`),
      "Unable to delete the testimonial.",
    ),

  // FAQs ------------------------------------------------------------------
  faqs: (params) =>
    request(
      apiClient.get("/api/admin/faqs", { params: query(params) }),
      "Unable to load FAQs.",
    ),

  createFAQ: (payload) =>
    request(apiClient.post("/api/faqs", payload), "Unable to create the FAQ."),

  updateFAQ: (id, payload) =>
    request(apiClient.patch(`/api/faqs/${id}`, payload), "Unable to update the FAQ."),

  toggleFAQ: (id) =>
    request(apiClient.patch(`/api/faqs/${id}/toggle`), "Unable to change the FAQ state."),

  deleteFAQ: (id) =>
    request(apiClient.delete(`/api/faqs/${id}`), "Unable to delete the FAQ."),

  // Services --------------------------------------------------------------
  services: (params) =>
    request(
      apiClient.get("/api/admin/services", { params: query(params) }),
      "Unable to load services.",
    ),
};

export default adminApi;
