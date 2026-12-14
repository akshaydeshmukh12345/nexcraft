import test from "node:test";
import assert from "node:assert/strict";

import { shouldClearAdminSession } from "../src/lib/sessionPolicy.js";

test("401 clears the admin session while 403 preserves it", () => {
  assert.equal(shouldClearAdminSession(401), true);
  assert.equal(shouldClearAdminSession(403), false);
  assert.equal(shouldClearAdminSession(500), false);
});
