import ApiError from "../utils/ApiError.js";
import { email, text } from "./helpers.js";

const PHONE_PATTERN = /^\+?[0-9]{10,15}$/;

export const CONTACT_STATUSES = ["new", "read", "replied", "closed"];

export function validateContactPayload(body = {}) {
  const phone = text(body.phone, { field: "Phone", max: 20 });

  if (phone && !PHONE_PATTERN.test(phone)) {
    throw ApiError.badRequest(
      "Phone must contain 10 to 15 digits, with an optional leading +",
    );
  }

  return {
    name: text(body.name, { field: "Name", required: true, max: 100 }),
    email: email(body.email),
    phone,
    company: text(body.company, { field: "Company", max: 150 }),
    subject: text(body.subject, { field: "Subject", required: true, max: 200 }),
    message: text(body.message, {
      field: "Message",
      required: true,
      max: 5000,
    }),
  };
}

export function validateContactStatus(body = {}) {
  return {
    status: text(body.status, { field: "Status", required: true, max: 20 }),
  };
}

export function isContactStatus(value) {
  return CONTACT_STATUSES.includes(value);
}
