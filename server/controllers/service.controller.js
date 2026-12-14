import Service from "../models/Service.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  validateServiceCreate,
  validateServiceUpdate,
} from "../validators/content.validator.js";
import { safeString } from "../utils/query.js";

// @desc    Get all active services
// @route   GET /api/services
// @access  Public
export const getServices = asyncHandler(async (req, res) => {
  const filter = { isActive: true };
  const category = safeString(req.query.category);

  if (category) {
    filter.category = category;
  }

  const services = await Service.find(filter)
    .sort({ order: 1, title: 1 })
    .select("-__v");

  res.status(200).json({
    success: true,
    count: services.length,
    data: services,
  });
});

// @desc    Get single active service by slug
// @route   GET /api/services/:slug
// @access  Public
export const getServiceBySlug = asyncHandler(async (req, res) => {
  const slug = safeString(req.params.slug).toLowerCase();
  const service = await Service.findOne({ slug, isActive: true }).select(
    "-__v",
  );

  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }

  res.status(200).json({
    success: true,
    data: service,
  });
});

// @desc    Create service (Admin)
// @route   POST /api/services
// @access  Private (Admin)
export const createService = asyncHandler(async (req, res) => {
  const payload = validateServiceCreate(req.body);

  const serviceExists = await Service.findOne({ slug: payload.slug });

  if (serviceExists) {
    res.status(409);
    throw new Error("A service with that slug already exists");
  }

  const service = new Service({
    ...payload,
    isActive: true,
  });

  const savedService = await service.save();

  res.status(201).json({
    success: true,
    data: savedService,
    message: "Service created successfully",
  });
});

// @desc    Update service
// @route   PATCH /api/services/:id
// @access  Private (Admin)
export const updateService = asyncHandler(async (req, res) => {
  const payload = validateServiceUpdate(req.body);

  const service = await Service.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  }).select("-__v");

  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }

  res.status(200).json({
    success: true,
    data: service,
    message: "Service updated successfully",
  });
});

// @desc    Delete/Deactivate service
// @route   DELETE /api/services/:id
// @access  Private (Admin)
export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true },
  ).select("-__v");

  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }

  res.status(200).json({
    success: true,
    data: {},
    message: "Service deactivated successfully",
  });
});
