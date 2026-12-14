import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeftRight, Save, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { GroningenMap, type MapLine, type MapPin } from "@/components/GroningenMap";
import { AddressPicker } from "@/components/AddressPicker";
import { JunctionModal } from "@/components/JunctionModal";
import { BikeSpaceKey, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { fetchBikeLayer, fetchNetwork, type BikeSpace, type LatLng } from "@/lib/bike-network";
import {
  fetchMinorJunctions,
  junctions,
  nearestJunction,
  type JunctionKind,
} from "@/lib/junctions";
import { junctionsAlong, planRoute } from "@/lib/route-planner";
import { planningJunctionPins } from "@/lib/planning-pins";
import { kinds, parts } from "@/lib/rules";
import { loadRoutes, storeRoutes, withRoute, type SavedRoute } from "@/lib/saved-routes";
import { cn } from "@/lib/utils";

const title = "Plan a bike route in Groningen — Fietswijs";
const description =
  "Plan a bike ride across Groningen and see what you meet on the way: cycle paths, bike lanes, bicycle streets, traffic lights, roundabouts and shark teeth.";

const spotPattern = /^\d{1,2}\.\d{1,6},\d{1,3}\.\d{1,6}$/;
/** A junction id or "lat,lng". */
function spotOrNothing(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  return spotPattern.test(value) || junctions.some((j) => j.id === value) ? value : undefined;
}

export const Route = createFileRoute("/plan")({
  // where the ride starts and ends: each a junction id or "lat,lng"
  validateSearch: (
    search: Record<string, unknown>,
  ): { from?: string; to?: string; entry?: "address" } => {
    const from = spotOrNothing(search["from"]);
    const to = spotOrNothing(search["to"]);
    return {
      ...(from ? { from } : {}),
      ...(to ? { to } : {}),
      ...(search["entry"] === "address" ? { entry: "address" as const } : {}),
    };
  },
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
  component: Plan,
});

function ends(from: string | undefined, to: string | undefined): { from?: string; to?: string } {
  return { ...(from ? { from } : {}), ...(to ? { to } : {}) };
}

function position(value: string | undefined): LatLng | null {
  if (!value) return null;
  const junction = junctions.find((j) => j.id === value);
  if (junction) return [junction.lat, junction.lng];
  const [lat, lng] = value.split(",").map(Number);
  return lat !== undefined && lng !== undefined && Number.isFinite(lat) && Number.isFinite(lng)
    ? [lat, lng]
    : null;
}

function nameOf(value: string | undefined): string {
  const junction = junctions.find((j) => j.id === value);
  if (junction) return junction.name;
  const spot = position(value);
  if (!spot) return "";
  const near = nearestJunction(junctions, spot[0], spot[1], 250);
  return near ? `Near ${near.name}` : "A spot on the map";
}

function distance(metres: number): string {
  return metres < 1000
    ? `${Math.max(10, Math.round(metres / 10) * 10)} m`
    : `${(metres / 1000).toFixed(1)} km`;
}

/** What each kind of stretch is called, and the rule that goes with it (from src/lib/rules.ts). */
const spaces: Record<BikeSpace, { label: string; dutch: string; description: string }> = {
  cyclepath: parts.cyclepath,
  bikelane: parts.bikelane,
  fietsstraat: parts.fietsstraat,
  road: { ...parts.street, label: "Shared with cars" },
};
const spaceOrder: BikeSpace[] = ["cyclepath", "bikelane", "fietsstraat", "road"];
const kindDot: Record<JunctionKind, string> = {
  roundabout: "bg-(--kind-roundabout)",
  signals: "bg-(--kind-signals)",
  priority: "bg-(--kind-priority)",
  plain: "bg-(--kind-plain)",
};
const chips: { kind: JunctionKind; label: string }[] = [
  { kind: "signals", label: "traffic lights" },
  { kind: "roundabout", label: "roundabout" },
  { kind: "priority", label: "shark teeth" },
];
/** stretches shorter than this are too small to list */
const SHORT = 30;

const field = "w-full rounded-lg border bg-card px-3 py-2 text-sm font-normal hover:border-primary";
const smallButton =
  "inline-flex items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-primary bg-card px-3 py-1.5 text-sm font-bold text-primary transition-all hover:-translate-y-0.5 hover:shadow-pop disabled:pointer-events-none disabled:opacity-50";

const nothingVisited: ReadonlySet<string> = new Set();

function Plan() {
  const { from, to, entry } = Route.useSearch();
  const navigate = Route.useNavigate();
  const setEnds = useCallback(
    (nextFrom: string | undefined, nextTo: string | undefined) =>
      void navigate({
        to: "/plan",
        search: { ...ends(nextFrom, nextTo), ...(entry ? { entry } : {}) },
      }),
    [navigate, entry],
  );

  const network = useQuery({
    queryKey: ["bike-network"],
    queryFn: fetchNetwork,
    staleTime: Infinity,
  });
  const { data: bikeLayer } = useQuery({
    queryKey: ["bike-layer"],
    queryFn: fetchBikeLayer,
    staleTime: Infinity,
  });
  const { data: minor = [] } = useQuery({
    queryKey: ["minor-junctions"],
    queryFn: fetchMinorJunctions,
    staleTime: Infinity,
  });

  const start = useMemo(() => position(from), [from]);
  const finish = useMemo(() => position(to), [to]);
  const route = useMemo(
    () => (network.data && start && finish ? planRoute(network.data, start, finish) : null),
    [network.data, start, finish],
  );
  const passed = useMemo(
    () => (route ? junctionsAlong(route.path, [...junctions, ...minor]) : []),
    [route, minor],
  );
  const marked = useMemo(() => passed.filter((p) => p.junction.kind !== "plain"), [passed]);
  const plainCount = passed.length - marked.length;
  const boxes = marked.filter((p) => p.junction.f?.includes("box")).length;

  const [openId, setOpenId] = useState<string | null>(null);
  const openJunction = openId
    ? (passed.find((p) => p.junction.id === openId)?.junction ?? null)
    : null;

  // saved routes live in this browser only, so they are read after the page has loaded
  const [saved, setSaved] = useState<SavedRoute[]>([]);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  useEffect(() => setSaved(loadRoutes()), []);
  useEffect(() => {
    setName("");
    setNotice(null);
  }, [from, to]);
  const suggested = from && to ? `${nameOf(from)} → ${nameOf(to)}` : "";
  const keep = (next: SavedRoute[], done: string) => {
    if (storeRoutes(next)) {
      setSaved(next);
      setNotice(done);
    } else {
      setNotice("This browser wouldn't store the route. Check that storage isn't blocked.");
    }
  };
  const save = () => {
    if (!route || !from || !to) return;
    keep(
      withRoute(saved, {
        id: `${Date.now().toString(36)}`,
        name: name.trim() || suggested,
        from,
        to,
        metres: Math.round(route.metres),
        savedAt: Date.now(),
      }),
      "Saved on this device.",
    );
  };

  const pins = useMemo<MapPin[]>(() => {
    const out: MapPin[] = [];
    if (start)
      out.push({
        id: "a",
        lat: start[0],
        lng: start[1],
        title: `Start: ${nameOf(from)}`,
        tone: "step",
        size: "step",
        label: "A",
      });
    if (finish)
      out.push({
        id: "b",
        lat: finish[0],
        lng: finish[1],
        title: `End: ${nameOf(to)}`,
        tone: "step",
        size: "step",
        label: "B",
      });
    out.push(...planningJunctionPins(passed));
    return out;
  }, [start, finish, from, to, passed]);

  const lines = useMemo<MapLine[]>(() => {
    const out: MapLine[] = [];
    if (bikeLayer)
      out.push({ id: "bike-space", tone: "bike", weight: 2, opacity: 0.5, paths: bikeLayer });
    if (route) {
      out.push({ id: "edge", tone: "outline", weight: 10, paths: [route.path] });
      const shared = route.stretches.filter((s) => s.space === "road").map((s) => s.path);
      const own = route.stretches.filter((s) => s.space !== "road").map((s) => s.path);
      if (shared.length > 0) out.push({ id: "shared", tone: "road", weight: 6, paths: shared });
      if (own.length > 0) out.push({ id: "own", tone: "bike", weight: 6, paths: own });
    }
    return out;
  }, [bikeLayer, route]);

  const clickMap = useCallback(
    (lat: number, lng: number) => {
      const spot = `${lat.toFixed(5)},${lng.toFixed(5)}`;
      if (!from) setEnds(spot, to);
      else setEnds(from, spot);
    },
    [from, to, setEnds],
  );
  const selectPin = useCallback((id: string) => {
    if (id !== "a" && id !== "b") setOpenId(id);
  }, []);

  const perSpace = spaceOrder
    .map((space) => ({
      space,
      metres: (route?.stretches ?? [])
        .filter((s) => s.space === space)
        .reduce((sum, s) => sum + s.metres, 0),
    }))
    .filter((row) => row.metres > 0);
  const ownShare =
    route && route.metres > 0
      ? Math.round(
          (perSpace.filter((r) => r.space !== "road").reduce((sum, r) => sum + r.metres, 0) /
            route.metres) *
            100,
        )
      : 0;
  const count = (kind: JunctionKind) => marked.filter((p) => p.junction.kind === kind).length;
  const along = useMemo(
    () =>
      route
        ? [
            ...route.stretches
              .filter((s) => s.metres >= SHORT)
              .map((stretch) => ({ at: stretch.at, stretch, junction: null })),
            ...marked.map((p) => ({ at: p.at, stretch: null, junction: p.junction })),
          ].sort((a, b) => a.at - b.at)
        : [],
    [route, marked],
  );

  const picker = (
    label: string,
    value: string | undefined,
    set: (next: string | undefined) => void,
  ) => (
    <label className="flex flex-col gap-1.5 text-sm font-semibold">
      {label}
      <select
        value={value ?? ""}
        onChange={(event) => set(event.target.value || undefined)}
        className={field}
      >
        <option value="">Choose a junction…</option>
        {value && spotPattern.test(value) && <option value={value}>{nameOf(value)}</option>}
        {junctions.map((j) => (
          <option key={j.id} value={j.id}>
            {j.name}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader active="plan">{`${saved.length} saved`}</SiteHeader>

      <main className="grid flex-1 gap-5 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className="flex min-w-0 flex-col gap-5">
          <div>
            <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
              Plan a ride, see what you'll meet.
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Choose where you start (A) and where you're going (B) — from the lists, or by clicking
              the map, or search for an address: the first map click sets A, the next sets B. The
              route prefers cycle paths and bicycle streets, and lists the bike rules you'll need
              along the way.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <nav aria-label="Route entry options" className="flex gap-2">
              <Link
                to="/plan"
                search={ends(from, to)}
                aria-current={!entry ? "page" : undefined}
                className={cn(smallButton, !entry && "bg-primary text-primary-foreground")}
              >
                Choose junctions
              </Link>
              <Link
                to="/plan"
                search={{ ...ends(from, to), entry: "address" }}
                aria-current={entry ? "page" : undefined}
                className={cn(smallButton, entry && "bg-primary text-primary-foreground")}
              >
                Enter addresses
              </Link>
            </nav>
            {entry === "address" ? (
              <>
                <AddressPicker
                  label="From (A) address"
                  value={from}
                  currentName={nameOf(from)}
                  onSelect={(spot) => setEnds(spot, to)}
                />
                <AddressPicker
                  label="To (B) address"
                  value={to}
                  currentName={nameOf(to)}
                  onSelect={(spot) => setEnds(from, spot)}
                />
                <p className="text-xs text-muted-foreground">
                  Groningen addresses from{" "}
                  <a
                    href="https://www.pdok.nl/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    PDOK / BAG
                  </a>
                  . Choose a result, then repeat for the other end. Routes join the nearest
                  bike-accessible street.
                </p>
              </>
            ) : (
              <>
                {picker("From (A)", from, (next) => setEnds(next, to))}
                {picker("To (B)", to, (next) => setEnds(from, next))}
              </>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={smallButton}
                disabled={!from && !to}
                onClick={() => setEnds(to, from)}
              >
                <ArrowLeftRight className="h-4 w-4" /> Swap
              </button>
              <button
                type="button"
                className={smallButton}
                disabled={!from && !to}
                onClick={() => setEnds(undefined, undefined)}
              >
                <X className="h-4 w-4" /> Clear
              </button>
            </div>
            <BikeSpaceKey />
            <div aria-label="Route junction dots" className="rounded-lg border bg-card p-3">
              <p className="text-xs font-semibold">
                Dots = junctions along your route. Click one to see its drawing.
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-2 text-xs">
                {(["signals", "roundabout", "priority", "plain"] as const).map((kind) => (
                  <li key={kind} className="flex items-center gap-1.5">
                    <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", kindDot[kind])} />
                    {kinds[kind].label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {network.isError && (
            <p role="alert" className="rounded-lg border border-destructive px-3 py-2 text-sm">
              The street data for planning couldn't be loaded.{" "}
              <button
                type="button"
                className="font-semibold underline"
                onClick={() => void network.refetch()}
              >
                Try again
              </button>
            </p>
          )}
          {start && finish && network.isPending && (
            <p className="text-sm text-muted-foreground">Working out your route…</p>
          )}
          {start && finish && network.data && !route && (
            <p role="alert" className="rounded-lg border bg-card px-3 py-2 text-sm">
              We couldn't find a way to cycle between these two spots. Try a spot closer to a
              street.
            </p>
          )}

          {route && (
            <>
              <section aria-labelledby="route-summary" className="rounded-lg border bg-card p-4">
                <h2 id="route-summary" className="font-display text-lg font-extrabold">
                  Your route
                </h2>
                <p className="mt-1 text-sm" data-testid="route-summary">
                  <span className="font-semibold">{distance(route.metres)}</span> · about{" "}
                  {route.minutes} min at an easy pace · {ownShare}% on bike space
                </p>
                <div
                  className="mt-3 flex h-3 overflow-hidden rounded-full border border-foreground"
                  aria-hidden="true"
                >
                  {perSpace.map((row) => (
                    <span
                      key={row.space}
                      style={{ flexGrow: row.metres }}
                      className={
                        row.space === "road" ? "bg-(--scene-ink)" : "bg-(--scene-bikepath)"
                      }
                    />
                  ))}
                </div>
                <ul className="mt-3 flex flex-col gap-1 text-sm">
                  {perSpace.map((row) => (
                    <li
                      key={row.space}
                      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2"
                    >
                      <span
                        className={cn(
                          "h-2.5 w-5 rounded-sm",
                          row.space === "road" ? "bg-(--scene-ink)" : "bg-(--scene-bikepath)",
                        )}
                      />
                      <span className="truncate">
                        {spaces[row.space].label}{" "}
                        <span className="text-xs italic text-muted-foreground">
                          {spaces[row.space].dutch}
                        </span>
                      </span>
                      <span className="tabular-nums">{distance(row.metres)}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
                  {chips
                    .filter((chip) => count(chip.kind) > 0)
                    .map((chip) => (
                      <li
                        key={chip.kind}
                        className="flex items-center gap-1.5 rounded-md border px-2.5 py-1"
                      >
                        <span className={cn("h-2.5 w-2.5 rounded-full", kindDot[chip.kind])} />
                        {count(chip.kind)} × {chip.label}
                      </li>
                    ))}
                  {boxes > 0 && (
                    <li className="rounded-md border px-2.5 py-1">{boxes} × with a bike box</li>
                  )}
                </ul>
              </section>

              <section aria-labelledby="route-along">
                <h2 id="route-along" className="font-display text-lg font-extrabold">
                  Along your route
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  From A to B. Pick a junction to open its drawing.
                </p>
                <ul className="mt-3 flex flex-col gap-2" data-testid="route-along">
                  {along.map((item) =>
                    item.junction ? (
                      <li key={`j-${item.junction.id}`}>
                        <button
                          type="button"
                          onClick={() => setOpenId(item.junction.id)}
                          className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border bg-card px-3 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-pop"
                        >
                          <span
                            className={cn(
                              "h-4 w-4 rounded-full border-2 border-card",
                              kindDot[item.junction.kind],
                            )}
                          />
                          <span className="min-w-0">
                            <span className="block truncate font-semibold leading-tight">
                              {kinds[item.junction.kind].label}
                              {item.junction.f?.includes("box") ? " · bike box" : ""}
                            </span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {item.junction.name}
                            </span>
                          </span>
                          <span className="text-xs tabular-nums text-muted-foreground">
                            {distance(item.at)}
                          </span>
                        </button>
                      </li>
                    ) : (
                      <li
                        key={`s-${Math.round(item.at)}`}
                        className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-1 text-sm"
                      >
                        <span
                          className={cn(
                            "h-6 w-1.5 rounded-full",
                            item.stretch.space === "road"
                              ? "bg-(--scene-ink)"
                              : "bg-(--scene-bikepath)",
                          )}
                        />
                        <span className="min-w-0 truncate">
                          <span className="font-medium">{spaces[item.stretch.space].label}</span>
                          {item.stretch.name && (
                            <span className="text-muted-foreground"> · {item.stretch.name}</span>
                          )}
                        </span>
                        <span className="text-xs tabular-nums text-muted-foreground">
                          {distance(item.stretch.metres)}
                        </span>
                      </li>
                    ),
                  )}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  {plainCount > 0 &&
                    `You also pass ${plainCount} smaller ${plainCount === 1 ? "junction" : "junctions"} with no lights or shark teeth recorded: look for signs, and without any, traffic from the right goes first. `}
                  Bits shorter than {SHORT} m are left out of the list.
                </p>
              </section>

              <section aria-labelledby="route-rules">
                <h2 id="route-rules" className="font-display text-lg font-extrabold">
                  What to know on this ride
                </h2>
                <dl className="mt-2 flex flex-col gap-2 text-sm">
                  {perSpace.map((row) => (
                    <div key={row.space} className="rounded-lg border bg-card px-3 py-2">
                      <dt className="font-semibold">{spaces[row.space].label}</dt>
                      <dd className="text-muted-foreground">{spaces[row.space].description}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <form
                className="flex flex-col gap-2 rounded-lg bg-callout p-4 text-callout-foreground"
                onSubmit={(event) => {
                  event.preventDefault();
                  save();
                }}
              >
                <label className="flex flex-col gap-1.5 text-sm font-semibold">
                  Save this route
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={suggested}
                    maxLength={80}
                    className={cn(field, "text-foreground")}
                  />
                </label>
                <button
                  type="submit"
                  className={cn(smallButton, "self-start bg-primary text-primary-foreground")}
                >
                  <Save className="h-4 w-4" /> Save route
                </button>
                <p className="text-xs" role="status">
                  {notice ?? "Routes are kept in this browser only, for now."}
                </p>
              </form>
            </>
          )}

          <section aria-labelledby="saved-routes">
            <h2 id="saved-routes" className="font-display text-lg font-extrabold">
              Saved routes
            </h2>
            {saved.length === 0 ? (
              <p className="mt-1 text-sm text-muted-foreground">
                Nothing saved yet. Plan a route and save it to find it here next time.
              </p>
            ) : (
              <ul className="mt-2 flex flex-col gap-2">
                {saved.map((row) => (
                  <li key={row.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                    <Link
                      to="/plan"
                      search={ends(row.from, row.to)}
                      className={cn(
                        "min-w-0 rounded-lg border bg-card px-3 py-2 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-pop",
                        row.from === from && row.to === to ? "border-primary" : "border-border",
                      )}
                    >
                      <span className="block truncate font-semibold leading-tight">{row.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {distance(row.metres)}
                      </span>
                    </Link>
                    <button
                      type="button"
                      aria-label={`Delete ${row.name}`}
                      onClick={() =>
                        keep(
                          saved.filter((r) => r.id !== row.id),
                          "Route deleted.",
                        )
                      }
                      className="flex w-11 items-center justify-center rounded-lg border bg-card transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-pop"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </section>

        <section className="order-first h-[420px] lg:sticky lg:top-6 lg:order-none lg:h-[calc(100dvh-3rem)]">
          <GroningenMap
            pins={pins}
            lines={lines}
            frame={from && to ? `${from}|${to}` : "plan"}
            visited={nothingVisited}
            onSelect={selectPin}
            onMapClick={clickMap}
          />
        </section>
      </main>

      <SiteFooter />

      <JunctionModal
        junction={openJunction}
        backLabel="Back to the route"
        onBack={() => setOpenId(null)}
        onClose={() => setOpenId(null)}
      />
    </div>
  );
}
