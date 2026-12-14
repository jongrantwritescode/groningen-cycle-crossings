import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";

import { GroningenMap } from "@/components/GroningenMap";
import { JunctionModal } from "@/components/JunctionModal";
import { END_PIN_IDS, mapFrame, routeLines, routePins } from "@/components/plan-map";
import { RouteAlong } from "@/components/RouteAlong";
import { RouteEndsForm } from "@/components/RouteEndsForm";
import { RouteSummary } from "@/components/RouteSummary";
import { SavedRoutesList } from "@/components/SavedRoutesList";
import { SaveRouteForm } from "@/components/SaveRouteForm";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useI18n } from "@/hooks/use-i18n";
import { fetchBikeLayer, fetchNetwork } from "@/lib/bike-network";
import { fetchMinorJunctions, junctions } from "@/lib/junctions";
import {
  ADDRESS_ENTRY,
  alongOf,
  ends,
  markedJunctions,
  nameOfIn,
  perSpaceOf,
  position,
  spacesIn,
  spotOrNothing,
  spotText,
  suggestedName,
} from "@/lib/plan-page";
import { junctionsAlong, planRoute } from "@/lib/route-planner";
import { loadRoutes, storeRoutes, withRoute } from "@/lib/saved-routes";

import type { MapLine, MapPin } from "@/components/GroningenMap";
import type { SavedRoute } from "@/lib/saved-routes";

/** The planning page: plan a ride across Groningen and see what it meets on the way. */

const title = "Plan a bike route in Groningen — Fietswijs";
const description =
  "Plan a bike ride across Groningen and see what you meet on the way: cycle paths, bike lanes, bicycle streets, traffic lights, roundabouts and shark teeth.";

export const Route = createFileRoute("/plan")({
  // where the ride starts and ends: each a junction id or "lat,lng"
  validateSearch: (
    search: Record<string, unknown>,
  ): { from?: string; to?: string; entry?: typeof ADDRESS_ENTRY } => {
    const from = spotOrNothing(search["from"]);
    const to = spotOrNothing(search["to"]);
    return {
      ...ends(from, to),
      ...(search["entry"] === ADDRESS_ENTRY ? { entry: ADDRESS_ENTRY } : {}),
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

const nothingVisited: ReadonlySet<string> = new Set();

function Plan() {
  const { m, t } = useI18n();
  const spaces = useMemo(() => spacesIn(m), [m]);
  const nameOf = (value: string | undefined) => nameOfIn(value, t);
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
  const marked = useMemo(() => markedJunctions(passed), [passed]);

  const [openId, setOpenId] = useState<string | null>(null);
  const openJunction = passed.find((p) => p.junction.id === openId)?.junction ?? null;

  // saved routes live in this browser only, so they are read after the page has loaded
  const [saved, setSaved] = useState<SavedRoute[]>([]);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  useEffect(() => setSaved(loadRoutes()), []);
  useEffect(() => {
    setName("");
    setNotice(null);
  }, [from, to]);
  const suggested = suggestedName(from, to, nameOf);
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

  const pins = useMemo<MapPin[]>(
    () => routePins({ m, t }, { ...ends(from, to), start, finish }, passed),
    [start, finish, from, to, passed, m, t],
  );
  const lines = useMemo<MapLine[]>(() => routeLines(bikeLayer, route), [bikeLayer, route]);

  const clickMap = useCallback(
    (lat: number, lng: number) => {
      const spot = spotText(lat, lng);
      if (!from) setEnds(spot, to);
      else setEnds(from, spot);
    },
    [from, to, setEnds],
  );
  const selectPin = useCallback((id: string) => {
    if (id !== END_PIN_IDS.start && id !== END_PIN_IDS.finish) setOpenId(id);
  }, []);

  const perSpace = perSpaceOf(route);
  const along = useMemo(() => alongOf(route, marked), [route, marked]);
  const bothEnds = Boolean(start && finish);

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

          <RouteEndsForm from={from} to={to} entry={entry} setEnds={setEnds} nameOf={nameOf} />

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
          {bothEnds && network.isPending && (
            <p className="text-sm text-muted-foreground">{t("workingOut")}</p>
          )}
          {bothEnds && network.data && !route && (
            <p role="alert" className="rounded-lg border bg-card px-3 py-2 text-sm">
              {t("noRoute")}
            </p>
          )}

          {route && (
            <>
              <RouteSummary route={route} perSpace={perSpace} spaces={spaces} marked={marked} />
              <RouteAlong
                along={along}
                spaces={spaces}
                plainCount={passed.length - marked.length}
                onOpen={setOpenId}
              />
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
              <SaveRouteForm
                name={name}
                setName={setName}
                suggested={suggested}
                notice={notice}
                onSave={save}
              />
            </>
          )}

          <SavedRoutesList
            saved={saved}
            from={from}
            to={to}
            onDelete={(id) =>
              keep(
                saved.filter((r) => r.id !== id),
                t("routeDeleted"),
              )
            }
          />
        </section>

        <section className="order-first h-[420px] lg:sticky lg:top-6 lg:order-none lg:h-[calc(100dvh-3rem)]">
          <GroningenMap
            pins={pins}
            lines={lines}
            frame={mapFrame(from, to)}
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
