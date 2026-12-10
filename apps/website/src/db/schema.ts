// Drizzle schema for the `public` schema of the Supabase database.
//
// RLS is enabled with no policies, so Supabase's Data API can't touch these tables.
// The app reads/writes them only through server functions over DB_URI.

import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const hospitals = pgTable("hospitals", {
  // ERstat-style id (e.g. "on_uhntoronto") so live ERstat data can be joined later.
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  // Fake wait time for now; replaced by ERstat /waits once we have a research key.
  waitMinutes: integer("wait_minutes").notNull(),
}).enableRLS();

export const comments = pgTable("comments", {
  id: serial("id").primaryKey(),
  hospitalId: text("hospital_id")
    .notNull()
    .references(() => hospitals.id, { onDelete: "cascade" }),
  username: text("username").notNull().default("anonymous"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}).enableRLS();

export type Hospital = typeof hospitals.$inferSelect;
export type Comment = typeof comments.$inferSelect;
