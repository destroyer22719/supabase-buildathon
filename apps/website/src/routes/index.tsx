import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

const STEPS = [
  ["Check the estimate", "Official wait times for 8 Toronto ERs, side by side."],
  ["Read the room", "Anonymous notes from people waiting there right now."],
  ["Add your voice", "Waiting yourself? Post an update for the next person."],
] as const;

function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 sm:py-28">
      <Mark />
      <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">ER Waitsource</h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">
        We’ve all been there, waiting. Let’s help each other.
        <br />
        <span className="font-medium text-foreground">Know before you go.</span>
      </p>

      <ul className="mt-12 grid gap-6 sm:grid-cols-3">
        {STEPS.map(([title, body]) => (
          <li key={title} className="border-t-2 border-accent pt-4">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{body}</p>
          </li>
        ))}
      </ul>

      <Link
        to="/hospitals"
        className="mt-10 inline-flex items-center rounded-lg bg-accent px-5 py-3 font-semibold text-background hover:opacity-90"
      >
        See all hospitals →
      </Link>
    </main>
  );
}

/** The favicon mark: a clock whose hands form two arms of a medical +. */
function Mark() {
  return (
    <svg viewBox="0 0 64 64" className="size-14" aria-hidden>
      <circle cx="32" cy="32" r="26" fill="none" stroke="var(--accent)" strokeWidth="4" />
      <path d="M32 32H18M32 32V46" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M32 32V14M32 32H46" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
