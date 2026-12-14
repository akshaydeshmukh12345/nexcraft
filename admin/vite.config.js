import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The admin console is a standalone app with its own dev and preview ports.
export default defineConfig({
  plugins: [react()],
  server: { port: 5174, strictPort: true },
  preview: { port: 4174, strictPort: true },
});
