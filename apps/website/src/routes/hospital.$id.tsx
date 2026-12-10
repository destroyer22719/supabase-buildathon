import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { formatWait, timeAgo, waitTone } from "#/lib/format.ts";
import { addComment, getHospital } from "#/server/hospitals.ts";

export const Route = createFileRoute("/hospital/$id")({
  loader: ({ params }) => getHospital({ data: params.id }),
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.hospital.name ?? "Hospital"} · ER Waitsource` }],
  }),
  component: HospitalPage,
});

function HospitalPage() {
  const { hospital, comments } = Route.useLoaderData();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/hospitals" className="text-sm text-muted-foreground hover:text-foreground">
        ← All hospitals
      </Link>

      <section className="mt-4 rounded-xl border bg-card p-6">
        <h1 className="text-2xl font-bold">{hospital.name}</h1>
        <div className="mt-4 flex items-baseline gap-3">
          <span className={`text-5xl font-bold tabular-nums ${waitTone(hospital.waitMinutes)}`}>
            {formatWait(hospital.waitMinutes)}
          </span>
          <span className="text-sm text-muted-foreground">estimated wait</span>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-semibold">From the waiting room</h2>
        <CommentForm hospitalId={hospital.id} />

        {comments.length === 0 ? (
          <p className="mt-6 text-sm text-muted-foreground">No comments yet. Be the first.</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {comments.map((c) => (
              <li key={c.id} className="rounded-xl border bg-card px-4 py-3">
                <p className="text-xs text-muted-foreground">
                  {c.username} ·{" "}
                  <time dateTime={new Date(c.createdAt).toISOString()}>{timeAgo(c.createdAt)}</time>
                </p>
                <p className="mt-1 whitespace-pre-wrap">{c.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

function CommentForm({ hospitalId }: { hospitalId: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      await addComment({ data: { hospitalId, message } });
      setMessage("");
      await router.invalidate();
    } catch {
      setError("Couldn’t post your comment. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={(event) => void onSubmit(event)} className="mt-3">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={500}
        rows={3}
        required
        placeholder="In the waiting room? How busy is it, how long have you waited?"
        className="w-full resize-none rounded-xl border bg-card px-4 py-3 text-sm placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
      />
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          Posting as anonymous · {message.length}/500
        </span>
        <button
          type="submit"
          disabled={pending || message.trim().length === 0}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-background hover:opacity-90 disabled:opacity-40"
        >
          {pending ? "Posting…" : "Post"}
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-rose-400">{error}</p>}
    </form>
  );
}
