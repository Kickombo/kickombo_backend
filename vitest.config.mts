import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  test: {
    include: ["test/**/*.test.ts"],
    globalSetup: ["test/setup/global-setup.ts"],
    setupFiles: ["test/setup/test-env.ts"],
    // Test files share one database, so they run one at a time
    fileParallelism: false,
    testTimeout: 15000,
    // Set-up hooks register users over HTTP; give slow machines room
    hookTimeout: 30000,
  },
});
