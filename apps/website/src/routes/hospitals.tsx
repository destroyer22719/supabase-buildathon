import { Link, createFileRoute } from "@tanstack/react-router";

import { formatWait, timeAgo, waitTone } from "#/lib/format.ts";
import { listHospitals } from "#/server/hospitals.ts";

export const Route = createFileRoute("/hospitals")({
  loader: () => listHospitals(),
  head: () => ({ meta: [{ title: "Hospitals · ER Waitsource" }] }),
  component: Hospitals,
});

function Hospitals() {
  const hospitals = Route.useLoaderData();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold">Toronto emergency rooms</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Sorted by estimated wait, shortest first.
      </p>

      <ul className="mt-6 divide-y rounded-xl border bg-card">
        {hospitals.map((h) => (
          <li key={h.id}>
            <Link
              to="/hospital/$id"
              params={{ id: h.id }}
              className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-white/5"
            >
              <div className="min-w-0">
                <p className="truncate font-medium">{h.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {h.commentCount} {h.commentCount === 1 ? "comment" : "comments"}
                  {h.lastCommentAt ? ` · last ${timeAgo(h.lastCommentAt)}` : ""}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className={`text-xl font-semibold tabular-nums ${waitTone(h.waitMinutes)}`}>
                  {formatWait(h.waitMinutes)}
                </p>
                <p className="text-xs text-muted-foreground">est. wait</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
