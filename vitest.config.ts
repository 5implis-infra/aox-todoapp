import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    maxWorkers: Number(process.env.AOXW_TEST_WORKERS) || 1,
    testTimeout: 5000,
    passWithNoTests: true,
    exclude: [...configDefaults.exclude, "e2e/**"],
  },
});
