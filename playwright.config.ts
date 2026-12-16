import { defineConfig } from "@playwright/test";
const previewUrl = process.env.E2E_BASE_URL;
export default defineConfig({
  testDir: "e2e",
  use: {
    baseURL: previewUrl ?? "http://localhost:3000",
    channel: process.platform === "win32" ? "chrome" : undefined,
  },
  webServer: previewUrl
    ? undefined
    : {
        command: "corepack pnpm start",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
      },
});
