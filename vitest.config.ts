import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  esbuild: { jsx: "automatic" },
  test: {
    environment: "jsdom",
    testTimeout: 20000,
    environmentOptions: { jsdom: { url: "http://localhost/" } },
    include: ["tests/**/*.test.tsx"],
    restoreMocks: true,
  },
});
