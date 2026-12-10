# ER Waitsource

**Official ER wait estimates, plus real talk from the people already in the waiting room.**

ER Waitsource tracks emergency-room wait times for Toronto hospitals and pairs each one with a
crowd-sourced feed: anyone sitting in an ER waiting room can post an anonymous comment about what
it's like right now (how busy it is, how long they've waited, what to expect).

> **In a medical emergency, call 911.** This site is informational only.

## Status (MVP)

- 8 Toronto ERs: Toronto General, St. Michael's, Sunnybrook, Toronto Western, Mount Sinai,
  Michael Garron, North York General, Humber River.
- **Wait times are seeded sample data.** Live estimates are planned from the
  [ERstat API](https://erstat.ca/developers) (`GET /api/v1/waits`), which requires a research or
  commercial key; the free key only covers `/closures` and `/coverage`. Hospital ids already use
  ERstat's format (e.g. `on_uhntoronto`) so live data can be joined in later.
- Comments are anonymous (username defaults to `anonymous`), with just a message and a timestamp.

## Pages

| Route           | What it shows                                                     |
| --------------- | ----------------------------------------------------------------- |
| `/`             | Landing page explaining the project                               |
| `/hospitals`    | All hospitals sorted by estimated wait, with comment counts       |
| `/hospital/:id` | A hospital's estimated wait, a comment form and the comments feed |

## Tech stack

- **[TanStack Start](https://tanstack.com/start)** (React 19): file-based routing, SSR, and
  server functions (`createServerFn`) for all data access.
- **[Supabase](https://supabase.com) Postgres** as the database.
- **[Drizzle ORM](https://orm.drizzle.team)** (`1.0.0-rc`) for the schema, queries and
  `drizzle-kit push`.
- **[Tailwind CSS v4](https://tailwindcss.com)** with a dark-only theme, and
  [lucide-react](https://lucide.dev) icons.
- **[Vite+](https://viteplus.dev)** (`vp`) as the toolchain: dev server, build, Oxlint, Oxfmt and
  type checking, in a pnpm monorepo.

## How it's built

```
apps/website/
├── drizzle.config.ts        # drizzle-kit config (public schema only, roles unmanaged)
└── src/
    ├── db/
    │   ├── schema.ts        # hospitals + comments tables
    │   ├── index.ts         # Drizzle client (server-only)
    │   └── seed.ts          # fake hospitals, waits and comments
    ├── server/hospitals.ts  # server functions: listHospitals, getHospital, addComment
    ├── lib/format.ts        # wait/time formatting helpers
    └── routes/              # __root, index, hospitals, hospital.$id
```

**Data model**

- `hospitals`: `id` (ERstat-style), `name`, `wait_minutes`
- `comments`: `id`, `hospital_id` → `hospitals`, `username` (default `anonymous`), `message`,
  `created_at`

**Data flow.** Route loaders call server functions, which query Postgres through Drizzle over a
direct connection (`DB_URI`). The browser never talks to the database. Both tables have Row Level
Security enabled with no policies, so they're also unreachable through Supabase's public Data API.
Posting a comment calls `addComment` (validated to 1–500 characters), then the route reloads.

## Environment variables

Create `apps/website/.env` (it's gitignored):

| Variable         | Required | Description                                                          |
| ---------------- | -------- | -------------------------------------------------------------------- |
| `DB_URI`         | Yes      | Postgres connection string for your Supabase project                 |
| `ERSTAT_API_KEY` | No       | ERstat API key (`esk_…`). Not used yet; reserved for live wait times |

```bash
DB_URI=postgresql://postgres.<project-ref>:<password>@aws-1-<region>.pooler.supabase.com:5432/postgres
ERSTAT_API_KEY=esk_...
```

Use the **Session pooler** connection string (Supabase dashboard → **Connect**). The direct
`db.<project-ref>.supabase.co` host is IPv6-only, and the IPv4 add-on isn't available on the free
plan. URL-encode any special characters in the password.

## Getting started

Requires Node.js ≥ 22.18 and the [Vite+ CLI](https://viteplus.dev/guide/) (`vp`).

```bash
vp install                 # install dependencies

cd apps/website
vp run db:push             # create the tables in Supabase
vp run db:seed             # wipe and insert sample hospitals + comments (safe to re-run)

cd ../..
vp run dev                 # http://localhost:3000
```

Other commands:

```bash
vp check                   # format, lint and type check
vp run ready               # check + test + build everything
vp run -r build            # production build
```

> **Drizzle + Supabase note:** `drizzle.config.ts` sets `entities.roles: false`. drizzle-kit
> `1.0.0-rc.6` ignores `provider: "supabase"` and would otherwise try to drop Supabase's built-in
> roles (`anon`, `authenticated`, `postgres`, …) on push.

## Attribution

Hospital data model and future live wait times from [ERstat](https://erstat.ca), free for
non-commercial use with attribution.
