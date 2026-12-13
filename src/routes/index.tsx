import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import { GroningenMap } from "@/components/GroningenMap";
import { JunctionModal } from "@/components/JunctionModal";
import { featured, junctions, type JunctionKind } from "@/lib/junctions";
import { kinds } from "@/lib/rules";
import { cn } from "@/lib/utils";

const title = "Fietswijs — learn Dutch bike rules on a map of Groningen";
const description =
  "Click any junction on a map of Groningen to see its real layout: shark teeth, cycle paths, roundabouts, traffic lights and who goes first.";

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

const kindOrder: JunctionKind[] = ["roundabout", "signals", "priority", "plain"];
const kindDot: Record<JunctionKind, string> = {
  roundabout: "bg-(--kind-roundabout)",
  signals: "bg-(--kind-signals)",
  priority: "bg-(--kind-priority)",
  plain: "bg-(--kind-plain)",
};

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
  const featuredIds = useMemo(() => new Set(featured.map((j) => j.id)), []);

  const open = useCallback((id: string) => {
    setOpenId(id);
    setVisited((prev) => new Set(prev).add(id));
  }, []);

  const current = junctions.find((j) => j.id === openId) ?? null;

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
          {visited.size} explored
        </p>
      </header>

      <main className="grid flex-1 gap-5 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className="flex min-w-0 flex-col gap-5">
          <div>
            <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
              Learn Dutch bike rules, one junction at a time.
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Every dot on the map is a real junction in Groningen. Click one to see how it is
              laid out, which way traffic flows, and what each lane and marking means.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs" aria-label="What the dot colours mean">
            {kindOrder.map((kind) => (
              <li key={kind} className="flex items-center gap-2">
                <span className={cn("h-3 w-3 shrink-0 rounded-full", kindDot[kind])} />
                {kinds[kind].label}
              </li>
            ))}
            <li className="flex items-center gap-2">
              <span className="h-3 w-3 shrink-0 rounded-full bg-success" />
              Explored
            </li>
          </ul>

          <div>
            <h2 className="font-display text-lg font-extrabold">Good places to start</h2>
            <ul className="mt-2 flex flex-col gap-2">
              {featured.map((j) => {
                const done = visited.has(j.id);
                return (
                  <li key={j.id}>
                    <button
                      type="button"
                      onClick={() => open(j.id)}
                      className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border-2 border-border bg-card px-3 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-pop"
                    >
                      <span
                        className={cn(
                          "flex h-7 w-7 items-center justify-center rounded-full text-success-foreground",
                          done ? "bg-success" : kindDot[j.kind],
                        )}
                      >
                        {done && <Check className="h-4 w-4" aria-label="explored" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold leading-tight">{j.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {kinds[j.kind].label}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Or open any of the {junctions.length} junctions
            <select
              value=""
              onChange={(event) => event.target.value && open(event.target.value)}
              className="w-full rounded-lg border-2 border-border bg-card px-3 py-2 text-sm font-normal hover:border-foreground"
            >
              <option value="">Choose a junction…</option>
              {kindOrder.map((kind) => (
                <optgroup key={kind} label={kinds[kind].label}>
                  {junctions
                    .filter((j) => j.kind === kind)
                    .map((j) => (
                      <option key={j.id} value={j.id}>
                        {j.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
        </section>

        <section className="min-h-[420px] lg:min-h-0">
          <GroningenMap
            junctions={junctions}
            featuredIds={featuredIds}
            visited={visited}
            onSelect={open}
          />
        </section>
      </main>

      <JunctionModal junction={current} onClose={() => setOpenId(null)} />
    </div>
  );
}
