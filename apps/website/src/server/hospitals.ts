import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { desc, eq, sql } from "drizzle-orm";

import { db } from "#/db/index.ts";
import { comments, hospitals } from "#/db/schema.ts";

export const listHospitals = createServerFn({ method: "GET" }).handler(async () =>
  db
    .select({
      id: hospitals.id,
      name: hospitals.name,
      waitMinutes: hospitals.waitMinutes,
      commentCount: sql<number>`count(${comments.id})::int`,
      lastCommentAt: sql<string | null>`max(${comments.createdAt})`,
    })
    .from(hospitals)
    .leftJoin(comments, eq(comments.hospitalId, hospitals.id))
    .groupBy(hospitals.id)
    .orderBy(hospitals.waitMinutes),
);

export const getHospital = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    const rows = await db.select().from(hospitals).where(eq(hospitals.id, id)).limit(1);
    const hospital = rows.at(0);
    if (!hospital) {
      // oxlint-disable-next-line only-throw-error -- TanStack Router's not-found signal
      throw notFound();
    }
    const feed = await db
      .select()
      .from(comments)
      .where(eq(comments.hospitalId, id))
      .orderBy(desc(comments.createdAt))
      .limit(100);
    return { hospital, comments: feed };
  });

export const addComment = createServerFn({ method: "POST" })
  .validator((input: { hospitalId: string; message: string }) => {
    const message = input.message.trim();
    if (message.length === 0 || message.length > 500) {
      throw new Error("Comment must be 1–500 characters.");
    }
    return { hospitalId: input.hospitalId, message };
  })
  .handler(async ({ data }) => {
    await db.insert(comments).values(data);
  });
