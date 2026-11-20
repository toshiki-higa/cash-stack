import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

import { cloudflareConfig } from "./cloudflare.config.ts";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "node",
          environment: "node",
          include: ["src/**/*.test.ts", "server/**/*.test.ts"],
          exclude: ["**/*.cf.test.ts"],
        },
      },
      {
        plugins: [
          cloudflareTest({
            miniflare: {
              compatibilityDate: cloudflareConfig.compatibilityDate,
              compatibilityFlags: cloudflareConfig.compatibilityFlags,
              bindings: { HELLO: "configured-in-test" },
            },
          }),
        ],
        test: {
          name: "cloudflare",
          include: ["server/**/*.cf.test.ts"],
        },
      },
    ],
    reporters: ["agent"],
    silent: "passed-only",
  },
});
