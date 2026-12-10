import { defineConfig } from "drizzle-kit";

// Load apps/website/.env (Node >= 22 built-in) when not already provided by the environment.
if (!process.env.DB_URI) {
  try {
    process.loadEnvFile(".env");
  } catch {
    // No .env file — rely on the environment.
  }
}

if (!process.env.DB_URI) {
  throw new Error("DB_URI is not set (see apps/website/.env)");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DB_URI,
  },
  // Only manage the app's own schema; leave Supabase-managed schemas (auth, storage, ...) alone.
  schemaFilter: ["public"],
  entities: {
    roles: {
      // Skip Supabase's built-in roles (anon, authenticated, service_role, ...).
      provider: "supabase",
    },
  },
});
