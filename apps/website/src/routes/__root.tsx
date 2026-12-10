import { HeadContent, Link, Scripts, createRootRoute } from "@tanstack/react-router";

import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ER Waitsource" },
      {
        name: "description",
        content: "Toronto ER wait estimates plus live notes from people in the waiting room.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-muted-foreground">Page not found.</p>
      <Link to="/hospitals" className="mt-4 inline-block text-accent hover:underline">
        Browse hospitals →
      </Link>
    </main>
  ),
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="flex flex-col">
        <header className="border-b">
          <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
            <Link to="/" className="font-semibold tracking-tight">
              ER <span className="text-accent">Waitsource</span>
            </Link>
            <Link
              to="/hospitals"
              className="text-sm text-muted-foreground hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              Hospitals
            </Link>
          </nav>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t">
          <div className="mx-auto max-w-3xl space-y-1 px-4 py-6 text-xs text-muted-foreground">
            <p>
              In a medical emergency, call <strong className="text-foreground">911</strong>. Don’t
              delay care based on this site.
            </p>
            <p>
              Wait times are sample data for now. Live estimates will come from{" "}
              <a href="https://erstat.ca" className="underline hover:text-foreground">
                ERstat
              </a>
              .
            </p>
          </div>
        </footer>
        <Scripts />
      </body>
    </html>
  );
}
