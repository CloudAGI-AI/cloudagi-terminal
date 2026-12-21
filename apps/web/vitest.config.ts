import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  test: {
    root,
    include: ["tests/**/*.test.ts"],
    environment: "node",
    env: { SITE_ROOT: root },
  },
});
