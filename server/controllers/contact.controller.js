import ContactMessage from "../models/ContactMessage.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  CONTACT_STATUSES,
  validateContactPayload,
  validateContactStatus,
} from "../validators/contact.validator.js";
import {
  buildCaseInsensitiveSearch,
  pickAllowed,
} from "../utils/query.js";
import { getPagination, paginationFields } from "../utils/pagination.js";

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
export const submitContact = asyncHandler(async (req, res) => {
  const payload = validateContactPayload(req.body);

  const newContact = new ContactMessage({
    ...payload,
    status: "new",
  });

  const savedContact = await newContact.save();

  res.status(201).json({
    success: true,
    data: {
      id: savedContact._id,
      name: savedContact.name,
      email: savedContact.email,
      subject: savedContact.subject,
      status: savedContact.status,
      createdAt: savedContact.createdAt,
    },
    message: "Contact message submitted successfully",
  });
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private (Admin)
export const getContacts = asyncHandler(async (req, res) => {
  const filter = {};
  const status = pickAllowed(req.query.status, CONTACT_STATUSES);

  if (status) {
    filter.status = status;
  }

  const searchConditions = buildCaseInsensitiveSearch(req.query.search, [
    "name",
    "email",
    "subject",
  ]);

  if (searchConditions) {
    filter.$or = searchConditions;
  }

  const { page, limit, skip } = getPagination(req.query);

  const [contacts, total] = await Promise.all([
    ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-__v"),
    ContactMessage.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: contacts.length,
    ...paginationFields(total, page, limit),
    data: contacts,
  });
});

// @desc    Get single contact message
// @route   GET /api/contact/:id
// @access  Private (Admin)
export const getContactById = asyncHandler(async (req, res) => {
  const contact = await ContactMessage.findById(req.params.id).select("-__v");

  if (!contact) {
    res.status(404);
    throw new Error("Contact message not found");
  }

  res.status(200).json({
    success: true,
    data: contact,
  });
});

// @desc    Update contact message status
// @route   PATCH /api/contact/:id/status
// @access  Private (Admin)
export const updateContactStatus = asyncHandler(async (req, res) => {
  const { status } = validateContactStatus(req.body);

  if (!CONTACT_STATUSES.includes(status)) {
    res.status(400);
    throw new Error(`Invalid status. Must be one of: ${CONTACT_STATUSES.join(", ")}`);
  }

  const contact = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true },
  ).select("-__v");

  if (!contact) {
    res.status(404);
    throw new Error("Contact message not found");
  }

  res.status(200).json({
    success: true,
    data: { status: contact.status },
    message: "Contact status updated successfully",
  });
});
