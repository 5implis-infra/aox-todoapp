import { aox } from './.aox/core/kit/e2e.mjs';
import { createServer } from "node:net";
import { defineConfig } from "@playwright/test";

// Free port asked to the system (port 0); never the dev port (ADR 0003).
async function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      server.close(() => resolve(port));
    });
  });
}

// Playwright reloads this file in each worker; the env var, set on the first
// load, is inherited by the workers so every load sees the same port.
const port = Number(process.env.AOXW_E2E_PORT) || (await freePort());
process.env.AOXW_E2E_PORT = String(port);
const aoxProjectConfig = defineConfig({
  testDir: "e2e",
  timeout: 15_000,
  expect: { timeout: 3_000 },
  workers: Number(process.env.AOXW_TEST_WORKERS_E2E) || 1,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    actionTimeout: 3_000,
    navigationTimeout: 5_000,
  },
  webServer: {
    command: `pnpm exec vite --host 127.0.0.1 --port ${port} --strictPort`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});

// aox:begin e2e
export default aox(aoxProjectConfig);
// aox:end
