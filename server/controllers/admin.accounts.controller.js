import mongoose from "mongoose";

import Admin from "../models/Admin.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { effectiveAccountStatus, isKnownAdminRole } from "../config/admin-permissions.js";
import { validateAdminAccountChange } from "../services/admin-account-policy.js";

const ACTIVE_SUPERADMIN_FILTER = {
  role: "superadmin",
  $or: [{ status: "active" }, { status: { $exists: false } }],
};

function accountResponse(account) {
  return {
    id: String(account._id),
    name: account.name,
    email: account.email,
    role: account.role,
    status: effectiveAccountStatus(account),
    createdAt: account.createdAt,
  };
}

export function createAdminAccountHandlers({
  AdminModel = Admin,
  startSession = () => mongoose.startSession(),
} = {}) {
  const listAdminAccounts = asyncHandler(async (_req, res) => {
    const accounts = await AdminModel.find({})
      .select("name email role status createdAt")
      .sort({ createdAt: 1, _id: 1 });

    res.status(200).json({
      success: true,
      count: accounts.length,
      data: accounts.map(accountResponse),
    });
  });

  const updateAdminAccount = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw ApiError.badRequest("Invalid account id");
  }

  const hasRole = Object.hasOwn(req.body || {}, "role");
  const hasStatus = Object.hasOwn(req.body || {}, "status");
  if (!hasRole && !hasStatus) {
    throw ApiError.badRequest("Provide a role or status to update");
  }

  if (hasRole && !isKnownAdminRole(req.body.role)) {
    throw ApiError.badRequest("Role must be admin or superadmin");
  }
  if (hasStatus && !["active", "disabled"].includes(req.body.status)) {
    throw ApiError.badRequest("Status must be active or disabled");
  }

  const actorId = String(req.admin._id);
  const targetId = String(req.params.id);
  const snapshot = await AdminModel.findById(targetId)
    .select("name email role status createdAt")
    .lean();
  if (!snapshot) throw ApiError.notFound("Admin account not found");

  const nextRole = hasRole ? req.body.role : snapshot.role;
  const nextStatus = hasStatus ? req.body.status : effectiveAccountStatus(snapshot);
  const removesActiveSuperadmin =
    snapshot.role === "superadmin" &&
    effectiveAccountStatus(snapshot) === "active" &&
    (nextRole !== "superadmin" || nextStatus !== "active");

  if (!removesActiveSuperadmin) {
    validateAdminAccountChange({
      actorId,
      targetId,
      actorRole: req.admin.role,
      targetRole: snapshot.role,
      targetStatus: effectiveAccountStatus(snapshot),
      nextRole,
      nextStatus,
      activeSuperadminCount: Number.POSITIVE_INFINITY,
    });

    const currentRecordFilter = {
      _id: targetId,
      role: snapshot.role,
      status: Object.hasOwn(snapshot, "status")
        ? snapshot.status
        : { $exists: false },
    };
    const updated = await AdminModel.findOneAndUpdate(
      currentRecordFilter,
      { $set: { role: nextRole, status: nextStatus } },
      { new: true, runValidators: true },
    ).select("name email role status createdAt");
    if (!updated) {
      throw ApiError.conflict("The account changed while this update was being applied. Reload and retry.");
    }

    return res.status(200).json({
      success: true,
      data: accountResponse(updated),
      message: "Admin account updated.",
    });
  }

  const session = await startSession();
  let updatedAccount;
  try {
    await session.withTransaction(async () => {
      const target = await AdminModel.findById(targetId).session(session);
      if (!target) throw ApiError.notFound("Admin account not found");

      const transactionNextRole = hasRole ? req.body.role : target.role;
      const transactionNextStatus = hasStatus ? req.body.status : effectiveAccountStatus(target);
      const transactionRemovesActiveSuperadmin =
        target.role === "superadmin" &&
        effectiveAccountStatus(target) === "active" &&
        (transactionNextRole !== "superadmin" || transactionNextStatus !== "active");

      const activeCount = transactionRemovesActiveSuperadmin
        ? await AdminModel.countDocuments(ACTIVE_SUPERADMIN_FILTER).session(session)
        : Number.POSITIVE_INFINITY;
      validateAdminAccountChange({
        actorId,
        targetId,
        actorRole: req.admin.role,
        targetRole: target.role,
        targetStatus: effectiveAccountStatus(target),
        nextRole: transactionNextRole,
        nextStatus: transactionNextStatus,
        activeSuperadminCount: activeCount,
      });

      if (transactionRemovesActiveSuperadmin) {
        // All concurrent superadmin demotions update a shared active account in
        // the same transaction, forcing a write conflict instead of write skew.
        const lockAccount = await AdminModel.findOne({
          ...ACTIVE_SUPERADMIN_FILTER,
          _id: { $ne: target._id },
        })
          .sort({ _id: 1 })
          .session(session)
          .select("+accountMutationVersion");

        if (!lockAccount) {
          throw ApiError.conflict("An active superadmin must remain available");
        }

        await AdminModel.updateOne(
          { _id: lockAccount._id },
          { $inc: { accountMutationVersion: 1 } },
          { session, timestamps: false },
        );
      }

      target.role = transactionNextRole;
      target.status = transactionNextStatus;
      await target.save({ session });
      updatedAccount = accountResponse(target);
    });
  } catch (error) {
    if (
      error.code === 20 ||
      error.codeName === "IllegalOperation" ||
      /transactions are not supported/i.test(error.message || "")
    ) {
      throw new ApiError(
        503,
        "Superadmin demotion or disable requires MongoDB transaction support.",
      );
    }
    throw error;
  } finally {
    await session.endSession();
  }

    res.status(200).json({
      success: true,
      data: updatedAccount,
      message: "Admin account updated.",
    });
  });

  return { listAdminAccounts, updateAdminAccount };
}

const accountHandlers = createAdminAccountHandlers();
export const listAdminAccounts = accountHandlers.listAdminAccounts;
export const updateAdminAccount = accountHandlers.updateAdminAccount;
