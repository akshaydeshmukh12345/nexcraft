export const ADMIN_PERMISSION = Object.freeze({
  dashboardRead: "dashboard:read",
  enquiriesRead: "enquiries:read",
  enquiriesUpdate: "enquiries:update",
  contactsRead: "contacts:read",
  contactsUpdate: "contacts:update",
  contentRead: "content:read",
  contentWrite: "content:write",
  contentPublish: "content:publish",
  contentDelete: "content:delete",
  accountsManage: "accounts:manage",
  settingsManage: "settings:manage",
});

const permissionsByRole = {
  admin: new Set([
    ADMIN_PERMISSION.dashboardRead,
    ADMIN_PERMISSION.enquiriesRead,
    ADMIN_PERMISSION.enquiriesUpdate,
    ADMIN_PERMISSION.contactsRead,
    ADMIN_PERMISSION.contactsUpdate,
    ADMIN_PERMISSION.contentRead,
    ADMIN_PERMISSION.contentWrite,
  ]),
  superadmin: new Set(Object.values(ADMIN_PERMISSION)),
};

export function hasPermission(account, permission) {
  if (!account || (account.status && account.status !== "active")) return false;
  return permissionsByRole[account.role]?.has(permission) || false;
}
