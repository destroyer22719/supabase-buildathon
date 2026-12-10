import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { tanstackConfig } from "@tanstack/oxlint-config";
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    // Vendored agent skills and generated files.
    ignorePatterns: ["**/.agents/**", "**/.claude/**", "**/routeTree.gen.ts", "**/drizzle/meta/**"],
  },
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: [
      ...new Set([...(cloudflare.ignorePatterns ?? []), ...(tanstackConfig.ignorePatterns ?? [])]),
      "**/.output/**",
      "**/.tanstack/**",
      "**/routeTree.gen.ts",
    ],
    // Type-aware linting + type checking run through tsrs-lint (bundled with Vite+).
    options: { typeAware: true, typeCheck: true },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "no-console": ["error", { allow: ["error"] }],
      "typescript/no-non-null-assertion": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    overrides: [
      {
        // TanStack Start app: shared TanStack Oxlint config.
        files: ["apps/website/**"],
        plugins: tanstackConfig.plugins,
        jsPlugins: tanstackConfig.jsPlugins,
        env: { ...tanstackConfig.env, node: true },
        rules: tanstackConfig.rules,
      },
    ],
  },
  run: {
    cache: true,
  },
});
