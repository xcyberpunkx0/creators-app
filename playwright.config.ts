import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir:"e2e", use:{baseURL:"http://localhost:3000",channel:process.platform==="win32"?"chrome":undefined},
  webServer:{command:"corepack pnpm start",url:"http://localhost:3000",reuseExistingServer:!process.env.CI}
});
