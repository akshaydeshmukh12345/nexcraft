export const ADMIN_PERMISSIONS = Object.freeze({
  dashboardRead: "dashboard:read",
  enquiriesRead: "enquiries:read",
  enquiriesUpdate: "enquiries:update",
  contactsRead: "contacts:read",
  contactsUpdate: "contacts:update",
  contentRead: "content:read",
  contentWrite: "content:write",
  contentPublish: "content:publish",
  contentDelete: "content:delete",
  accountsRead: "accounts:read",
  accountsManage: "accounts:manage",
  settingsManage: "settings:manage",
});

const permissionsByRole = Object.freeze({
  admin: new Set([
    ADMIN_PERMISSIONS.dashboardRead,
    ADMIN_PERMISSIONS.enquiriesRead,
    ADMIN_PERMISSIONS.enquiriesUpdate,
    ADMIN_PERMISSIONS.contactsRead,
    ADMIN_PERMISSIONS.contactsUpdate,
    ADMIN_PERMISSIONS.contentRead,
    ADMIN_PERMISSIONS.contentWrite,
  ]),
  superadmin: new Set(Object.values(ADMIN_PERMISSIONS)),
});

export function effectiveAccountStatus(account) {
  // Documents created before the status field was added remain active.
  return account?.status || "active";
}

export function hasAdminPermission(account, permission) {
  if (!account || effectiveAccountStatus(account) !== "active") return false;
  return permissionsByRole[account.role]?.has(permission) || false;
}

export function isKnownAdminRole(role) {
  return Object.hasOwn(permissionsByRole, role);
}
