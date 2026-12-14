// Creates the first admin account.
// Usage: npm run create-admin -- "Name" email@example.com "strong-password"
import "dotenv/config";

import mongoose from "mongoose";

import Admin from "../models/Admin.js";
import { connectDB } from "../config/db.js";

const [, , nameArg, emailArg, passwordArg] = process.argv;
const name = nameArg || process.env.ADMIN_NAME;
const email = (emailArg || process.env.ADMIN_EMAIL || "").toLowerCase();
const password = passwordArg || process.env.ADMIN_PASSWORD;

if (!name || !email || !password) {
  console.error(
    'Usage: npm run create-admin -- "Admin Name" admin@example.com "strong-password"',
  );
  process.exit(1);
}

if (password.length < 8) {
  console.error("Password must be at least 8 characters.");
  process.exit(1);
}

async function run() {
  await connectDB();

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.error(`An admin with ${email} already exists.`);
    process.exitCode = 1;
    return;
  }

  // The Admin model hashes the password on save.
  await Admin.create({
    name,
    email,
    password,
    role: "superadmin",
  });

  console.log(`Admin created: ${email}`);
}

run()
  .catch((error) => {
    console.error("Unable to create admin:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
