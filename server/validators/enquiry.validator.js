import ApiError from "../utils/ApiError.js";
import {
  boolean,
  email,
  stringArray,
  text,
} from "./helpers.js";

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
];

const PHONE_PATTERN = /^\+?[0-9]{10,15}$/;

export function validateEnquiryPayload(body = {}) {
  const clientName = text(body.clientName, {
    field: "Client name",
    required: true,
    max: 100,
  });
  const emailAddress = email(body.email);
  const projectDescription = text(body.projectDescription, {
    field: "Project description",
    required: true,
    max: 2000,
  });
  const privacyConsent = boolean(body.privacyConsent);

  if (!privacyConsent) {
    throw ApiError.badRequest("Privacy consent is required");
  }

  const phone = text(body.phone, { field: "Phone", max: 20 });

  if (phone && !PHONE_PATTERN.test(phone)) {
    throw ApiError.badRequest(
      "Phone must contain 10 to 15 digits, with an optional leading +",
    );
  }

  const referenceUrls = stringArray(body.referenceUrls, {
    field: "Reference URLs",
    maxItems: 10,
    maxLength: 1000,
  });

  return {
    clientName,
    email: emailAddress,
    phone,
    company: text(body.company, { field: "Company", max: 150 }),
    selectedServices: stringArray(body.selectedServices, {
      field: "Selected services",
      maxItems: 20,
      maxLength: 100,
    }),
    projectDescription,
    projectGoals: text(body.projectGoals, {
      field: "Project goals",
      max: 2000,
    }),
    targetAudience: text(body.targetAudience, {
      field: "Target audience",
      max: 200,
    }),
    budget: text(body.budget, { field: "Budget", max: 100 }),
    timeline: text(body.timeline, { field: "Timeline", max: 100 }),
    referenceUrls: referenceUrls || [],
    additionalNotes: text(body.additionalNotes, {
      field: "Additional notes",
      max: 1000,
    }),
    privacyConsent,
  };
}

export function validateEnquiryStatus(body = {}) {
  return {
    status: text(body.status, { field: "Status", required: true, max: 20 }),
  };
}

export function validateEnquiryNotes(body = {}) {
  if (typeof body.notes !== "string") {
    throw ApiError.badRequest("Notes must be text");
  }

  return {
    notes: text(body.notes, { field: "Notes", max: 1000 }),
  };
}

export function isEnquiryStatus(value) {
  return ENQUIRY_STATUSES.includes(value);
}
