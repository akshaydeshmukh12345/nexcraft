import test from "node:test";
import assert from "node:assert/strict";

import { ADMIN_PERMISSIONS, effectiveAccountStatus, hasAdminPermission } from "../config/admin-permissions.js";
import { createProtect, requirePermission } from "../middleware/auth.middleware.js";
import { validateAdminAccountChange } from "../services/admin-account-policy.js";
import adminAuthRoutes from "../routes/admin.auth.routes.js";
import adminAccountsRoutes from "../routes/admin.accounts.routes.js";
import adminDashboardRoutes from "../routes/admin.dashboard.routes.js";
import adminContentRoutes from "../routes/admin.content.routes.js";
import enquiryRoutes from "../routes/enquiry.routes.js";
import contactRoutes from "../routes/contact.routes.js";
import serviceRoutes from "../routes/service.routes.js";
import portfolioRoutes from "../routes/portfolio.routes.js";
import testimonialRoutes from "../routes/testimonial.routes.js";
import faqRoutes from "../routes/faq.routes.js";
import Admin from "../models/Admin.js";
import { createAdminAccountHandlers } from "../controllers/admin.accounts.controller.js";

function invoke(middleware, req = {}) {
  return new Promise((resolve) => {
    const res = {
      statusCode: 200,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(body) {
        this.body = body;
        resolve({ error: undefined, res: this, req });
        return this;
      },
    };
    middleware(req, res, (error) => resolve({ error, res, req }));
  });
}

function routeLayer(router, path, method) {
  return router.stack.find(
    (layer) => layer.route?.path === path && layer.route.methods[method],
  )?.route;
}

function guards(router, path, method) {
  const route = routeLayer(router, path, method);
  assert.ok(route, `Missing ${method.toUpperCase()} ${path} route`);
  const routeHandlers = route.stack.map((layer) => layer.handle);
  const routerHandlers = router.stack
    .filter((layer) => !layer.route)
    .map((layer) => layer.handle);
  return [...routerHandlers, ...routeHandlers];
}

function assertPermission(router, path, method, permission) {
  const handlers = guards(router, path, method);
  assert.ok(handlers.some((handler) => handler.requiresAuthentication), `${method} ${path} must authenticate`);
  assert.ok(
    handlers.some((handler) => handler.requiredPermission === permission),
    `${method} ${path} must require ${permission}`,
  );
}

test("legacy Admin records remain active; public admin permissions are restricted", () => {
  const legacyAdmin = { role: "admin" };
  const activeAdmin = { role: "admin", status: "active" };
  const owner = { role: "superadmin", status: "active" };
  const pending = { role: "admin", status: "pending" };

  assert.equal(effectiveAccountStatus(legacyAdmin), "active");
  assert.equal(hasAdminPermission(legacyAdmin, ADMIN_PERMISSIONS.dashboardRead), true);
  assert.equal(hasAdminPermission(activeAdmin, ADMIN_PERMISSIONS.contentWrite), true);
  assert.equal(hasAdminPermission(activeAdmin, ADMIN_PERMISSIONS.contentPublish), false);
  assert.equal(hasAdminPermission(activeAdmin, ADMIN_PERMISSIONS.contentDelete), false);
  assert.equal(hasAdminPermission(activeAdmin, ADMIN_PERMISSIONS.accountsManage), false);
  assert.equal(hasAdminPermission(activeAdmin, ADMIN_PERMISSIONS.settingsManage), false);
  assert.equal(hasAdminPermission(owner, ADMIN_PERMISSIONS.settingsManage), true);
  assert.equal(hasAdminPermission(pending, ADMIN_PERMISSIONS.dashboardRead), false);
  assert.deepEqual(Admin.schema.path("role").enumValues, ["superadmin", "admin"]);
  assert.equal(Admin.schema.path("status").defaultValue, "active");
  assert.deepEqual(Admin.schema.path("status").enumValues, ["pending", "active", "disabled"]);
});

test("permission middleware returns 403 without clearing or replacing a session", async () => {
  const result = await invoke(
    requirePermission(ADMIN_PERMISSIONS.contentPublish),
    { admin: { _id: "a1", role: "admin", status: "active" } },
  );
  assert.equal(result.error?.status, 403);

  const ownerResult = await invoke(
    requirePermission(ADMIN_PERMISSIONS.contentPublish),
    { admin: { _id: "s1", role: "superadmin", status: "active" } },
  );
  assert.equal(ownerResult.error, undefined);
});

test("protect rejects missing, expired, inactive and unknown-account sessions", async () => {
  const noToken = await invoke(
    createProtect({ AdminModel: {} }),
    { headers: {} },
  );
  assert.equal(noToken.res.statusCode, 401);

  const expired = await invoke(
    createProtect({
      AdminModel: {},
      verifyToken() {
        const error = new Error("expired");
        error.name = "TokenExpiredError";
        throw error;
      },
    }),
    { headers: { authorization: "Bearer expired" } },
  );
  assert.equal(expired.res.statusCode, 401);
  assert.match(expired.error.message, /Session expired/);

  const pending = await invoke(
    createProtect({
      AdminModel: {
        findById: () => ({ select: async () => ({ _id: "a1", role: "admin", status: "pending" }) }),
      },
      verifyToken: () => ({ id: "a1", role: "superadmin" }),
    }),
    { headers: { authorization: "Bearer valid-signature" } },
  );
  assert.equal(pending.res.statusCode, 401);

  const missingAccount = await invoke(
    createProtect({
      AdminModel: { findById: () => ({ select: async () => null }) },
      verifyToken: () => ({ id: "gone", role: "superadmin" }),
    }),
    { headers: { authorization: "Bearer valid-signature" } },
  );
  assert.equal(missingAccount.res.statusCode, 401);
});

test("permissions use the current database role rather than JWT role claims", async () => {
  const result = await invoke(
    createProtect({
      AdminModel: {
        findById: () => ({ select: async () => ({ _id: "a1", role: "admin", status: "active" }) }),
      },
      verifyToken: () => ({ id: "a1", role: "superadmin" }),
    }),
    { headers: { authorization: "Bearer signed-token" } },
  );
  assert.equal(result.error, undefined);
  assert.equal(result.req.admin.role, "admin");
  assert.equal(hasAdminPermission(result.req.admin, ADMIN_PERMISSIONS.accountsManage), false);
});

test("account policy blocks self-disable, self-demotion and loss of the last active superadmin", () => {
  const baseline = {
    actorId: "owner-1",
    targetId: "owner-2",
    actorRole: "superadmin",
    targetRole: "superadmin",
    targetStatus: "active",
    nextRole: "admin",
    nextStatus: "active",
    activeSuperadminCount: 2,
  };

  assert.throws(
    () => validateAdminAccountChange({ ...baseline, targetId: "owner-1" }),
    /demote your own account/,
  );
  assert.throws(
    () => validateAdminAccountChange({ ...baseline, targetId: "owner-1", nextRole: "superadmin", nextStatus: "disabled" }),
    /disable your own account/,
  );
  assert.throws(
    () => validateAdminAccountChange({ ...baseline, activeSuperadminCount: 1 }),
    /last active superadmin/,
  );
  assert.equal(validateAdminAccountChange(baseline).removesActiveSuperadmin, true);
});

test("superadmin can approve a pending admin through a mocked single-document update", async () => {
  const id = "507f1f77bcf86cd799439011";
  let updateFilter;
  let updateValues;
  const AdminModel = {
    findById() {
      return {
        select() {
          return { lean: async () => ({ _id: id, name: "Pending", email: "pending@example.test", role: "admin", status: "pending" }) };
        },
      };
    },
    findOneAndUpdate(filter, update) {
      updateFilter = filter;
      updateValues = update.$set;
      return {
        select: async () => ({
          _id: id,
          name: "Pending",
          email: "pending@example.test",
          role: update.$set.role,
          status: update.$set.status,
          createdAt: new Date("2026-01-01T00:00:00Z"),
        }),
      };
    },
  };
  const { updateAdminAccount } = createAdminAccountHandlers({ AdminModel });
  const result = await invoke(
    updateAdminAccount,
    {
      params: { id },
      body: { status: "active" },
      admin: { _id: "507f191e810c19729de860ea", role: "superadmin", status: "active" },
    },
  );
  // Invoke captures the middleware's next callback; this request succeeds and
  // writes only to the fake model above.
  assert.equal(result.error, undefined);
  assert.equal(result.res.statusCode, 200);
  assert.equal(updateFilter.status, "pending");
  assert.deepEqual(updateValues, { role: "admin", status: "active" });
  assert.equal("password" in result.res.body.data, false);
});

test("admin account listing never returns passwords or reset tokens", async () => {
  const AdminModel = {
    find() {
      return {
        select() {
          return {
            sort: async () => [{
              _id: "507f1f77bcf86cd799439011",
              name: "Account",
              email: "account@example.test",
              role: "admin",
              status: "pending",
              password: "not-returned",
              resetPasswordToken: "not-returned",
              createdAt: new Date("2026-01-01T00:00:00Z"),
            }],
          };
        },
      };
    },
  };
  const { listAdminAccounts } = createAdminAccountHandlers({ AdminModel });
  const result = await invoke(listAdminAccounts);
  const account = result.res.body.data[0];
  assert.equal(account.status, "pending");
  assert.equal("password" in account, false);
  assert.equal("resetPasswordToken" in account, false);
});

test("account endpoint refuses to disable the last active superadmin without saving", async () => {
  const ownerId = "507f1f77bcf86cd799439011";
  let saveCalls = 0;
  const owner = {
    _id: ownerId,
    name: "Owner",
    email: "owner@example.test",
    role: "superadmin",
    status: "active",
    createdAt: new Date("2026-01-01T00:00:00Z"),
    save: async () => { saveCalls += 1; },
  };
  const AdminModel = {
    findById: () => ({
      select: () => ({ lean: async () => owner }),
      session: async () => owner,
    }),
    countDocuments: () => ({ session: async () => 1 }),
  };
  const session = {
    withTransaction: async (operation) => operation(),
    endSession: async () => {},
  };
  const { updateAdminAccount } = createAdminAccountHandlers({
    AdminModel,
    startSession: async () => session,
  });
  const result = await invoke(updateAdminAccount, {
    params: { id: ownerId },
    body: { status: "disabled" },
    admin: { _id: "507f191e810c19729de860ea", role: "superadmin", status: "active" },
  });
  assert.equal(result.error?.status, 409);
  assert.match(result.error.message, /last active superadmin/);
  assert.equal(saveCalls, 0);
});

test("existing route guards distinguish public, read, write, publish, delete and account actions", () => {
  for (const path of ["/stats", "/enquiries/recent", "/enquiries/status-counts", "/projects/counts", "/testimonials/counts", "/faqs/counts"]) {
    assertPermission(adminDashboardRoutes, path, "get", ADMIN_PERMISSIONS.dashboardRead);
  }
  for (const path of ["/portfolio", "/testimonials", "/faqs", "/services"]) {
    assertPermission(adminContentRoutes, path, "get", ADMIN_PERMISSIONS.contentRead);
  }

  assert.equal(guards(adminAuthRoutes, "/login", "post").some((handler) => handler.requiresAuthentication), false);
  assert.equal(guards(adminAuthRoutes, "/signup-otp", "post").some((handler) => handler.requiresAuthentication), false);
  assert.equal(guards(adminAuthRoutes, "/register", "post").some((handler) => handler.requiresAuthentication), false);
  assert.ok(guards(adminAuthRoutes, "/me", "get").some((handler) => handler.requiresAuthentication));
  assert.ok(guards(adminAuthRoutes, "/logout", "post").some((handler) => handler.requiresAuthentication));

  assert.ok(guards(adminAccountsRoutes, "/", "get").some((handler) => handler.requiredPermission === ADMIN_PERMISSIONS.accountsManage));
  assert.ok(guards(adminAccountsRoutes, "/:id", "patch").some((handler) => handler.requiredPermission === ADMIN_PERMISSIONS.accountsManage));

  assert.equal(guards(enquiryRoutes, "/", "post").some((handler) => handler.requiresAuthentication), false);
  assertPermission(enquiryRoutes, "/", "get", ADMIN_PERMISSIONS.enquiriesRead);
  assertPermission(enquiryRoutes, "/:id", "get", ADMIN_PERMISSIONS.enquiriesRead);
  assertPermission(enquiryRoutes, "/:id/status", "patch", ADMIN_PERMISSIONS.enquiriesUpdate);
  assertPermission(enquiryRoutes, "/:id/notes", "patch", ADMIN_PERMISSIONS.enquiriesUpdate);

  assert.equal(guards(contactRoutes, "/", "post").some((handler) => handler.requiresAuthentication), false);
  assertPermission(contactRoutes, "/", "get", ADMIN_PERMISSIONS.contactsRead);
  assertPermission(contactRoutes, "/:id", "get", ADMIN_PERMISSIONS.contactsRead);
  assertPermission(contactRoutes, "/:id/status", "patch", ADMIN_PERMISSIONS.contactsUpdate);

  assert.equal(guards(serviceRoutes, "/", "get").some((handler) => handler.requiresAuthentication), false);
  assertPermission(serviceRoutes, "/", "post", ADMIN_PERMISSIONS.contentWrite);
  assertPermission(serviceRoutes, "/:id", "patch", ADMIN_PERMISSIONS.contentWrite);
  assertPermission(serviceRoutes, "/:id", "delete", ADMIN_PERMISSIONS.contentDelete);

  assert.equal(guards(portfolioRoutes, "/", "get").some((handler) => handler.requiresAuthentication), false);
  assertPermission(portfolioRoutes, "/", "post", ADMIN_PERMISSIONS.contentWrite);
  assertPermission(portfolioRoutes, "/:id", "patch", ADMIN_PERMISSIONS.contentWrite);
  assertPermission(portfolioRoutes, "/:id/publish", "patch", ADMIN_PERMISSIONS.contentPublish);

  assert.equal(guards(testimonialRoutes, "/", "get").some((handler) => handler.requiresAuthentication), false);
  assertPermission(testimonialRoutes, "/", "post", ADMIN_PERMISSIONS.contentWrite);
  assertPermission(testimonialRoutes, "/:id", "patch", ADMIN_PERMISSIONS.contentWrite);
  assertPermission(testimonialRoutes, "/:id", "delete", ADMIN_PERMISSIONS.contentDelete);
  assertPermission(testimonialRoutes, "/:id/publish", "patch", ADMIN_PERMISSIONS.contentPublish);

  assert.equal(guards(faqRoutes, "/", "get").some((handler) => handler.requiresAuthentication), false);
  assertPermission(faqRoutes, "/", "post", ADMIN_PERMISSIONS.contentWrite);
  assertPermission(faqRoutes, "/:id", "patch", ADMIN_PERMISSIONS.contentWrite);
  assertPermission(faqRoutes, "/:id", "delete", ADMIN_PERMISSIONS.contentDelete);
  assertPermission(faqRoutes, "/:id/toggle", "patch", ADMIN_PERMISSIONS.contentPublish);
});
