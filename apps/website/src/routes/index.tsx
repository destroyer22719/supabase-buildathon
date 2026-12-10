import { Link, createFileRoute } from "@tanstack/react-router";
import { Clock, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 sm:py-28">
      <p className="text-sm font-medium tracking-wide text-accent uppercase">Toronto ERs</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">ER Waitsource</h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">
        The official wait estimate tells you the number. The people already in the waiting room tell
        you the rest.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <Clock className="size-5 text-accent" />
          <h2 className="mt-3 font-semibold">Official estimates</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Reported wait times for emergency departments across Toronto, side by side.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <MessageSquare className="size-5 text-accent" />
          <h2 className="mt-3 font-semibold">From the waiting room</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Anonymous, real-time notes from people waiting right now: how busy it is, what to
            expect.
          </p>
        </div>
      </div>

      <Link
        to="/hospitals"
        className="mt-10 inline-flex items-center rounded-lg bg-accent px-5 py-3 font-semibold text-background hover:opacity-90"
      >
        See hospitals →
      </Link>
    </main>
  );
}
