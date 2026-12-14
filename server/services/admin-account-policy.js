import ApiError from "../utils/ApiError.js";

export function validateAdminAccountChange({
  actorId,
  targetId,
  actorRole,
  targetRole,
  targetStatus,
  nextRole,
  nextStatus,
  activeSuperadminCount,
}) {
  if (String(actorId) === String(targetId)) {
    if (nextStatus === "disabled") {
      throw ApiError.forbidden("You cannot disable your own account");
    }
    if (actorRole === "superadmin" && nextRole !== "superadmin") {
      throw ApiError.forbidden("You cannot demote your own account");
    }
  }

  const removesActiveSuperadmin =
    targetRole === "superadmin" &&
    targetStatus === "active" &&
    (nextRole !== "superadmin" || nextStatus !== "active");

  if (removesActiveSuperadmin && activeSuperadminCount <= 1) {
    throw ApiError.conflict("The last active superadmin cannot be disabled or demoted");
  }

  return { removesActiveSuperadmin };
}
