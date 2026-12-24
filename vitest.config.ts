import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: {
        bindings: {
          GARMIN_API_KEY: "test-api-key",
          // Dummy value for tests only. Must be 32+ chars or verifyOwner rejects it.
          OWNER_PASSWORD: "test-owner-password-0123456789-abcdefgh",
        },
      },
    }),
  ],
});
