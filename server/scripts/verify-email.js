import "dotenv/config";

import { verifyEmailTransport } from "../services/email.service.js";

const status = await verifyEmailTransport();
if (!status.configured || !status.verified) {
  console.error(status.message);
  process.exitCode = 1;
} else {
  console.log("SMTP connection and authentication verified. No email was sent.");
}
