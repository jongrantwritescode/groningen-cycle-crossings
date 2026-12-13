import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useCallback, useState } from "react";

import { GroningenMap } from "@/components/GroningenMap";
import { IntersectionModal } from "@/components/IntersectionModal";
import { intersections } from "@/lib/intersections";
import { cn } from "@/lib/utils";

const title = "Fietswijs — learn Dutch bike rules on a map of Groningen";
const description =
  "Click junctions on a map of Groningen to see how they work: shark teeth, bike rings, all-green lights and who goes first.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Logo() {
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect width={64} height={64} rx={16} className="fill-primary" />
      <path d="M8 22h14l-7 20zM25 22h14l-7 20zM42 22h14l-7 20z" className="fill-primary-foreground" />
    </svg>
  );
}

function Index() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [visited, setVisited] = useState<ReadonlySet<string>>(() => new Set());

  const open = useCallback((id: string) => {
    setOpenId(id);
    setVisited((prev) => new Set(prev).add(id));
  }, []);

  const current = intersections.find((i) => i.id === openId) ?? null;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex items-center justify-between gap-4 border-b-2 border-foreground px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Logo />
          <div className="min-w-0">
            <p className="font-display text-xl font-extrabold leading-none">Fietswijs</p>
            <p className="truncate text-xs text-muted-foreground">Bike-wise in Groningen</p>
          </div>
        </div>
        <p className="shrink-0 rounded-full border-2 border-foreground bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
          {visited.size}/{intersections.length} explored
        </p>
      </header>

      <main className="grid flex-1 gap-5 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className="flex min-w-0 flex-col gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
              Learn Dutch bike rules, one junction at a time.
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Click a numbered junction on the map of Groningen. You'll get a drawing of how it
              works — roll over the markings and signs to find out what they mean.
            </p>
          </div>

          <ol className="flex flex-col gap-2">
            {intersections.map((i, index) => {
              const done = visited.has(i.id);
              return (
                <li key={i.id}>
                  <button
                    type="button"
                    onClick={() => open(i.id)}
                    className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border-2 border-border bg-card px-3 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-pop"
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full font-display text-sm font-extrabold",
                        done
                          ? "bg-success text-success-foreground"
                          : "bg-primary text-primary-foreground",
                      )}
                    >
                      {done ? <Check className="h-4 w-4" aria-label="explored" /> : index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold leading-tight">{i.title}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        <span className="italic">{i.dutch}</span> · {i.location}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="min-h-[420px] lg:min-h-0">
          <GroningenMap intersections={intersections} visited={visited} onSelect={open} />
        </section>
      </main>

      <IntersectionModal intersection={current} onClose={() => setOpenId(null)} />
    </div>
  );
}
