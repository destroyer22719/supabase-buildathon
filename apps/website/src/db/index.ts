// Server-only: never import this module from client code.
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const connectionString = process.env.DB_URI;

if (!connectionString) {
  throw new Error("DB_URI is not set (see apps/website/.env)");
}

declare global {
  // Reuse one client across dev-server reloads instead of opening a new pool each time.
  var pgClient: ReturnType<typeof postgres> | undefined;
}

// `prepare: false` keeps this compatible with Supabase's transaction pooler (port 6543)
// if DB_URI is switched to it for serverless deploys; it is harmless on other connections.
const client = globalThis.pgClient ?? postgres(connectionString, { prepare: false });

if (process.env.NODE_ENV !== "production") {
  globalThis.pgClient = client;
}

export const db = drizzle({ client });
