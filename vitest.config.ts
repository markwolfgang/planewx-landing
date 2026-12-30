import { defineConfig } from "vitest/config"
import path from "node:path"

export default defineConfig({
  esbuild: {
    jsx: "automatic",
  },
  test: {
    environment: "jsdom",
    include: [
      "lib/**/*.test.ts",
      "lib/**/*.test.tsx",
      "components/**/*.test.ts",
      "components/**/*.test.tsx",
      "app/*.test.tsx",
      "app/blog/**/*.test.ts",
      "app/blog/**/*.test.tsx",
      "app/learn/**/*.test.ts",
      "app/learn/**/*.test.tsx",
      "app/ga-customs/**/*.test.ts",
      "app/boldface/**/*.test.tsx",
      "app/eaa-members/**/*.test.tsx",
      "app/flyer-members/**/*.test.tsx",
      "app/ejopa/**/*.test.tsx",
    ],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
})
