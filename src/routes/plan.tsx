import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeftRight, Save, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { GroningenMap } from "@/components/GroningenMap";
import { AddressPicker } from "@/components/AddressPicker";
import { JunctionModal } from "@/components/JunctionModal";
import { BikeSpaceKey, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useI18n } from "@/hooks/use-i18n";
import { fetchBikeLayer, fetchNetwork } from "@/lib/bike-network";
import { fetchMinorJunctions, junctions, nearestJunction } from "@/lib/junctions";
import { junctionsAlong, planRoute } from "@/lib/route-planner";
import { planningJunctionPins } from "@/lib/planning-pins";
import { showDutch } from "@/lib/i18n";
import { parts } from "@/lib/rules";
import { loadRoutes, storeRoutes, withRoute } from "@/lib/saved-routes";
import { cn } from "@/lib/utils";

import type { MapLine, MapPin } from "@/components/GroningenMap";
import type { I18n } from "@/hooks/use-i18n";
import type { BikeSpace, LatLng } from "@/lib/bike-network";
import type { JunctionKind } from "@/lib/junctions";
import type { Messages } from "@/lib/i18n";
import type { SavedRoute } from "@/lib/saved-routes";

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

function nameOfIn(value: string | undefined, t: I18n["t"]): string {
  const junction = junctions.find((j) => j.id === value);
  if (junction) return junction.name;
  const spot = position(value);
  if (!spot) return "";
  const near = nearestJunction(junctions, spot[0], spot[1], 250);
  return near ? t("nearJunction", { name: near.name }) : t("spotOnMap");
}

function distanceIn(metres: number, num: I18n["num"]): string {
  return metres < 1000
    ? `${num(Math.max(10, Math.round(metres / 10) * 10))} m`
    : `${num(metres / 1000, 1)} km`;
}

/** What each kind of stretch is called, and the rule that goes with it (from src/lib/rules.ts). */
function spacesIn(
  m: Messages,
): Record<BikeSpace, { label: string; dutch: string; description: string }> {
  return {
    cyclepath: { ...parts.cyclepath, ...m.parts.cyclepath },
    bikelane: { ...parts.bikelane, ...m.parts.bikelane },
    fietsstraat: { ...parts.fietsstraat, ...m.parts.fietsstraat },
    road: { ...parts.street, ...m.parts.street, label: m.ui.sharedWithCars },
  };
}
const spaceOrder: BikeSpace[] = ["cyclepath", "bikelane", "fietsstraat", "road"];
const kindDot: Record<JunctionKind, string> = {
  roundabout: "bg-(--kind-roundabout)",
  signals: "bg-(--kind-signals)",
  priority: "bg-(--kind-priority)",
  plain: "bg-(--kind-plain)",
};
const chips = [
  { kind: "signals", label: "chipSignals" },
  { kind: "roundabout", label: "chipRoundabout" },
  { kind: "priority", label: "chipPriority" },
] as const satisfies readonly { kind: JunctionKind; label: keyof Messages["ui"] }[];
/** stretches shorter than this are too small to list */
const SHORT = 30;

const field = "w-full rounded-lg border bg-card px-3 py-2 text-sm font-normal hover:border-primary";
const smallButton =
  "inline-flex items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-primary bg-card px-3 py-1.5 text-sm font-bold text-primary transition-all hover:-translate-y-0.5 hover:shadow-pop disabled:pointer-events-none disabled:opacity-50";

const nothingVisited: ReadonlySet<string> = new Set();

function Plan() {
  const { m, t, num, language } = useI18n();
  const kinds = m.kinds;
  const spaces = useMemo(() => spacesIn(m), [m]);
  const nameOf = (value: string | undefined) => nameOfIn(value, t);
  const distance = (metres: number) => distanceIn(metres, num);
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
      setNotice(t("storeFailed"));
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
      t("savedOnDevice"),
    );
  };

  const pins = useMemo<MapPin[]>(() => {
    const out: MapPin[] = [];
    if (start)
      out.push({
        id: "a",
        lat: start[0],
        lng: start[1],
        title: t("startPin", { name: nameOfIn(from, t) }),
        tone: "step",
        size: "step",
        label: "A",
      });
    if (finish)
      out.push({
        id: "b",
        lat: finish[0],
        lng: finish[1],
        title: t("endPin", { name: nameOfIn(to, t) }),
        tone: "step",
        size: "step",
        label: "B",
      });
    out.push(...planningJunctionPins(passed, m));
    return out;
  }, [start, finish, from, to, passed, m, t]);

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
        <option value="">{t("chooseJunction")}</option>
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
      <SiteHeader active="plan">{t("savedCounter", { count: saved.length })}</SiteHeader>

      <main className="grid flex-1 gap-5 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className="flex min-w-0 flex-col gap-5">
          <div>
            <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
              {t("planTitle")}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">{t("planIntro")}</p>
          </div>

          <div className="flex flex-col gap-3">
            <nav aria-label={t("entryOptions")} className="flex gap-2">
              <Link
                to="/plan"
                search={ends(from, to)}
                aria-current={!entry ? "page" : undefined}
                className={cn(smallButton, !entry && "bg-primary text-primary-foreground")}
              >
                {t("chooseJunctions")}
              </Link>
              <Link
                to="/plan"
                search={{ ...ends(from, to), entry: "address" }}
                aria-current={entry ? "page" : undefined}
                className={cn(smallButton, entry && "bg-primary text-primary-foreground")}
              >
                {t("enterAddresses")}
              </Link>
            </nav>
            {entry === "address" ? (
              <>
                <AddressPicker
                  label={t("fromAddress")}
                  end="start"
                  value={from}
                  currentName={nameOf(from)}
                  onSelect={(spot) => setEnds(spot, to)}
                />
                <AddressPicker
                  label={t("toAddress")}
                  end="destination"
                  value={to}
                  currentName={nameOf(to)}
                  onSelect={(spot) => setEnds(from, spot)}
                />
                <p className="text-xs text-muted-foreground">
                  {t("addressesFrom")}{" "}
                  <a
                    href="https://www.pdok.nl/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    PDOK / BAG
                  </a>
                  {t("addressesHelp")}
                </p>
              </>
            ) : (
              <>
                {picker(t("from"), from, (next) => setEnds(next, to))}
                {picker(t("to"), to, (next) => setEnds(from, next))}
              </>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={smallButton}
                disabled={!from && !to}
                onClick={() => setEnds(to, from)}
              >
                <ArrowLeftRight className="h-4 w-4" /> {t("swap")}
              </button>
              <button
                type="button"
                className={smallButton}
                disabled={!from && !to}
                onClick={() => setEnds(undefined, undefined)}
              >
                <X className="h-4 w-4" /> {t("clear")}
              </button>
            </div>
            <BikeSpaceKey />
            <div aria-label={t("routeDots")} className="rounded-lg border bg-card p-3">
              <p className="text-xs font-semibold">{t("routeDotsText")}</p>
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
              {t("networkFailed")}{" "}
              <button
                type="button"
                className="font-semibold underline"
                onClick={() => void network.refetch()}
              >
                {t("tryAgain")}
              </button>
            </p>
          )}
          {start && finish && network.isPending && (
            <p className="text-sm text-muted-foreground">{t("workingOut")}</p>
          )}
          {start && finish && network.data && !route && (
            <p role="alert" className="rounded-lg border bg-card px-3 py-2 text-sm">
              {t("noRoute")}
            </p>
          )}

          {route && (
            <>
              <section aria-labelledby="route-summary" className="rounded-lg border bg-card p-4">
                <h2 id="route-summary" className="font-display text-lg font-extrabold">
                  {t("yourRoute")}
                </h2>
                <p className="mt-1 text-sm" data-testid="route-summary">
                  <span className="font-semibold">{distance(route.metres)}</span> ·{" "}
                  {t("routeSummary", { minutes: num(route.minutes), share: num(ownShare) })}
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
                        {showDutch(language, spaces[row.space].label, spaces[row.space].dutch) && (
                          <span className="text-xs italic text-muted-foreground" lang="nl">
                            {spaces[row.space].dutch}
                          </span>
                        )}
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
                        {count(chip.kind)} × {t(chip.label)}
                      </li>
                    ))}
                  {boxes > 0 && (
                    <li className="rounded-md border px-2.5 py-1">
                      {boxes} × {t("chipWithBox")}
                    </li>
                  )}
                </ul>
              </section>

              <section aria-labelledby="route-along">
                <h2 id="route-along" className="font-display text-lg font-extrabold">
                  {t("alongRoute")}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">{t("alongHint")}</p>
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
                              {item.junction.f?.includes("box") ? ` · ${t("bikeBox")}` : ""}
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
                  {plainCount === 1 && t("smallerOne")}
                  {plainCount > 1 && t("smallerMany", { count: num(plainCount) })}
                  {t("shortLeftOut", { length: `${num(SHORT)} m` })}
                </p>
              </section>

              <section aria-labelledby="route-rules">
                <h2 id="route-rules" className="font-display text-lg font-extrabold">
                  {t("knowOnRide")}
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
                  {t("saveThisRoute")}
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
                  <Save className="h-4 w-4" /> {t("saveRoute")}
                </button>
                <p className="text-xs" role="status">
                  {notice ?? t("browserOnly")}
                </p>
              </form>
            </>
          )}

          <section aria-labelledby="saved-routes">
            <h2 id="saved-routes" className="font-display text-lg font-extrabold">
              {t("savedRoutes")}
            </h2>
            {saved.length === 0 ? (
              <p className="mt-1 text-sm text-muted-foreground">{t("nothingSaved")}</p>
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
                      aria-label={t("deleteRoute", { name: row.name })}
                      onClick={() =>
                        keep(
                          saved.filter((r) => r.id !== row.id),
                          t("routeDeleted"),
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
        backLabel={t("backToRoute")}
        onBack={() => setOpenId(null)}
        onClose={() => setOpenId(null)}
      />
    </div>
  );
}
