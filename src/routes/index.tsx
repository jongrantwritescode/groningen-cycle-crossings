import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Images, Info } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import { ComingSoonModal } from "@/components/ComingSoonModal";
import { GroningenMap, type MapLine, type MapPin } from "@/components/GroningenMap";
import { JunctionModal } from "@/components/JunctionModal";
import { LessonModal } from "@/components/LessonModal";
import { MoreModal } from "@/components/MoreModal";
import { PriorityDiamond } from "@/components/PriorityDiamond";
import { BikeSpaceKey, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { fetchBikeLayer } from "@/lib/bike-network";
import {
  fetchMinorJunctions,
  junctions,
  lessonGalleries,
  mainGallery,
  nearestJunction,
  type JunctionKind,
} from "@/lib/junctions";
import { lessons } from "@/lib/lessons";
import { kinds } from "@/lib/rules";
import { cn } from "@/lib/utils";

const title = "Fietswijs — learn Dutch bike rules on a map of Groningen";
const description =
  "Six quick steps teach you Dutch cycling rules on a map of Groningen — then explore the real layout of junctions all over the city.";

export const Route = createFileRoute("/")({
  // "explore" is the full map; without it the visitor is on the six guided steps
  // "kind" narrows the dots on the full map to one kind of junction
  validateSearch: (search: Record<string, unknown>): { view?: "explore"; kind?: JunctionKind } => {
    if (search["view"] !== "explore") return {};
    const kind = kindOrder.find((k) => k === search["kind"]);
    return kind ? { view: "explore", kind } : { view: "explore" };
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
  component: Index,
});

const kindOrder: JunctionKind[] = ["roundabout", "signals", "priority", "plain"];
const kindDot: Record<JunctionKind, string> = {
  roundabout: "bg-(--kind-roundabout)",
  signals: "bg-(--kind-signals)",
  priority: "bg-(--kind-priority)",
  plain: "bg-(--kind-plain)",
};

const stepPins: MapPin[] = lessons.map((l, i) => ({
  id: l.id,
  lat: l.junction.lat,
  lng: l.junction.lng,
  title: `Step ${i + 1}: ${l.title}`,
  tone: "step",
  size: "step",
  label: String(i + 1),
}));
// the step that teaches each kind of junction: the legend's information buttons open it
const kindExample: Record<JunctionKind, string> = {
  roundabout: "roundabout",
  signals: "allgreen",
  priority: "sharkteeth",
  plain: "equal",
};
const kindCount = Object.fromEntries(
  kindOrder.map((kind) => [kind, junctions.filter((j) => j.kind === kind).length]),
) as Record<JunctionKind, number>;
const junctionPins: MapPin[] = junctions.map((j) => ({
  id: j.id,
  lat: j.lat,
  lng: j.lng,
  title: j.name,
  tone: j.kind,
  size: "small",
}));

const actionLink =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-all hover:-translate-y-0.5 hover:shadow-pop";
const actionPrimary = "bg-primary text-primary-foreground";
const actionOutline = "border-[1.5px] border-primary bg-card text-primary";
// rows in the step list and the legend: thin border, a soft lift on hover
const row =
  "rounded-lg border bg-card transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-pop";
function Index() {
  const { view, kind: filter } = Route.useSearch();
  const exploring = view === "explore";
  const pins = useMemo(
    () => (exploring ? junctionPins.filter((pin) => !filter || pin.tone === filter) : stepPins),
    [exploring, filter],
  );
  const [openId, setOpenId] = useState<string | null>(null);
  const [visited, setVisited] = useState<ReadonlySet<string>>(() => new Set());

  const open = useCallback((id: string) => {
    setOpenId(id);
    setVisited((prev) => new Set(prev).add(id));
  }, []);
  // the open "See more" gallery ("main", or the id of the step it belongs to), and the gallery
  // the open junction was picked from
  const [galleryKey, setGalleryKey] = useState<string | null>(null);
  const [fromGallery, setFromGallery] = useState<string | null>(null);
  const [comingSoon, setComingSoon] = useState(false);
  // smaller junctions have no dot; they are opened by clicking their spot on the full map
  const { data: minor = [] } = useQuery({
    queryKey: ["minor-junctions"],
    queryFn: fetchMinorJunctions,
    staleTime: Infinity,
    enabled: exploring,
  });
  // every cycle path, bike lane and bicycle street in the city, drawn in red over the map
  const { data: bikeLayer } = useQuery({
    queryKey: ["bike-layer"],
    queryFn: fetchBikeLayer,
    staleTime: Infinity,
  });
  const lines = useMemo<MapLine[]>(
    () =>
      bikeLayer
        ? [{ id: "bike-space", tone: "bike", weight: 2, opacity: 0.5, paths: bikeLayer }]
        : [],
    [bikeLayer],
  );
  const clickMap = useCallback(
    (lat: number, lng: number, reach: number) => {
      const hit = nearestJunction([...junctions, ...minor], lat, lng, reach);
      if (hit) open(hit.id);
      else setComingSoon(true);
    },
    [minor, open],
  );
  const close = useCallback(() => {
    setOpenId(null);
    setComingSoon(false);
    setGalleryKey(null);
    setFromGallery(null);
  }, []);
  const gallery =
    galleryKey === null
      ? null
      : galleryKey === "main"
        ? mainGallery
        : (lessonGalleries[galleryKey] ?? null);
  const openGallery = (key: string) => {
    setOpenId(null);
    setGalleryKey(key);
  };
  const backFromGallery = () => {
    const key = galleryKey;
    close();
    if (key && key !== "main") open(key);
  };

  const stepIndex = lessons.findIndex((l) => l.id === openId);
  const lesson = lessons[stepIndex] ?? null;
  const junction = lesson
    ? null
    : (junctions.find((j) => j.id === openId) ?? minor.find((j) => j.id === openId) ?? null);
  const pickFromGallery = (id: string) => {
    setFromGallery(galleryKey);
    setGalleryKey(null);
    open(id);
  };
  const backFromJunction = () => {
    setOpenId(null);
    setGalleryKey(fromGallery);
    setFromGallery(null);
  };
  const previousStep = () => {
    const previous = lessons[stepIndex - 1];
    if (previous) open(previous.id);
    else close();
  };
  const stepsDone = useMemo(() => lessons.filter((l) => visited.has(l.id)).length, [visited]);
  const allDone = stepsDone === lessons.length;
  const nextStep = () => {
    const next = lessons[stepIndex + 1];
    if (next) open(next.id);
    else close();
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader active={exploring ? "explore" : "learn"} onNavigate={close}>
        {exploring
          ? `${[...junctions, ...minor].filter((j) => visited.has(j.id)).length} explored`
          : `${stepsDone} of ${lessons.length} steps`}
      </SiteHeader>

      <main className="grid flex-1 gap-5 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        {exploring ? (
          <section className="flex min-w-0 flex-col gap-5">
            <div>
              <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
                Now explore the real thing.
              </h1>
              <p className="mt-3 text-sm text-muted-foreground">
                Every dot on the map is a real junction in Groningen — and you can click any other
                crossing of streets too. Click one to see how it is laid out, which way traffic
                flows, and what each lane and marking means.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-extrabold">What the dots mean</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Pick a kind to show only those dots. The{" "}
                <Info className="inline h-3.5 w-3.5 align-text-bottom" aria-hidden="true" /> opens
                the worked example for it.
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {kindOrder.map((kind) => {
                  const on = filter === kind;
                  return (
                    <li key={kind} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                      <Link
                        to="/"
                        search={on ? { view: "explore" } : { view: "explore", kind }}
                        activeOptions={{ exact: true, includeSearch: true }}
                        aria-current={on ? "true" : undefined}
                        className={cn(
                          row,
                          "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 text-left",
                          on && "border-primary bg-secondary text-secondary-foreground",
                          filter && !on && "opacity-60",
                        )}
                      >
                        <span
                          className={cn("h-5 w-5 rounded-full border-2 border-card", kindDot[kind])}
                        />
                        <span className="truncate font-semibold leading-tight">
                          {kinds[kind].label}
                        </span>
                        <span className="text-xs tabular-nums opacity-75">{kindCount[kind]}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => open(kindExample[kind])}
                        aria-label={`Example: ${kinds[kind].label}`}
                        title="See the worked example"
                        className={cn(
                          row,
                          "flex w-11 items-center justify-center hover:text-primary",
                        )}
                      >
                        <Info className="h-5 w-5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3">
                <BikeSpaceKey />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-success" />
                  Green = you have explored it
                </span>
                {filter && (
                  <Link to="/" search={{ view: "explore" }} className="font-semibold underline">
                    Show all kinds
                  </Link>
                )}
              </div>
            </div>

            <label className="flex flex-col gap-1.5 text-sm font-semibold">
              Open a junction by name
              <select
                value=""
                onChange={(event) => event.target.value && open(event.target.value)}
                className="w-full rounded-lg border bg-card px-3 py-2 text-sm font-normal hover:border-primary"
              >
                <option value="">Choose a junction…</option>
                {kindOrder
                  .filter((kind) => !filter || kind === filter)
                  .map((kind) => (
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
        ) : (
          <section className="flex min-w-0 flex-col gap-4">
            <div>
              <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
                Learn Dutch bike rules in six steps.
              </h1>
              <p className="mt-3 text-sm text-muted-foreground">
                Work through the six numbered junctions on the map of Groningen. Each one opens a
                drawing — roll over the markings and signs to find out what they mean.
              </p>
            </div>

            <ol className="flex flex-col gap-2">
              {lessons.map((l, index) => {
                const done = visited.has(l.id);
                return (
                  <li key={l.id}>
                    <button
                      type="button"
                      onClick={() => open(l.id)}
                      className={cn(
                        row,
                        "grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 px-3 py-2.5 text-left",
                      )}
                    >
                      <span
                        className={cn(
                          "sign-tile flex h-10 w-10 items-center justify-center rounded-md font-display text-base font-extrabold",
                          done && "is-done",
                        )}
                      >
                        {done ? <Check className="h-4 w-4" aria-label="done" /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold leading-tight">
                          {l.title}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          <span className="italic">{l.dutch}</span> · {l.junction.name}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <BikeSpaceKey />

            <button
              type="button"
              onClick={() => openGallery("main")}
              className={cn(actionLink, actionPrimary)}
            >
              <Images className="h-4 w-4" /> See more: six harder junctions
            </button>

            {allDone ? (
              <div className="rounded-lg bg-callout p-4 text-callout-foreground">
                <p className="flex items-center gap-2 font-display text-lg font-extrabold">
                  <PriorityDiamond className="h-5 w-5" /> All six steps done!
                </p>
                <p className="mt-1 text-sm">
                  Ready for the real thing? See how {junctions.length} junctions across Groningen
                  are actually laid out.
                </p>
                <Link
                  to="/"
                  search={{ view: "explore" }}
                  className={cn(actionLink, actionPrimary, "mt-3")}
                >
                  Continue to the full map <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <Link to="/" search={{ view: "explore" }} className={cn(actionLink, actionOutline)}>
                Skip the steps <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </section>
        )}

        <section className="order-first h-[420px] lg:order-none lg:h-auto">
          <GroningenMap
            pins={pins}
            lines={lines}
            frame={exploring ? "explore" : "steps"}
            autoFit={!exploring}
            visited={visited}
            onSelect={open}
            onMapClick={exploring ? clickMap : undefined}
          />
        </section>
      </main>

      <SiteFooter />

      <LessonModal
        lesson={lesson}
        step={stepIndex + 1}
        total={lessons.length}
        onNext={exploring ? undefined : nextStep}
        backLabel={exploring ? "Back to the map" : undefined}
        onMore={() => lesson && openGallery(lesson.id)}
        onBack={exploring ? close : previousStep}
        onClose={close}
      />
      <MoreModal
        gallery={gallery}
        backLabel={
          galleryKey === "main" || !galleryKey
            ? "Back to the steps"
            : exploring
              ? "Back to the example"
              : `Back to step ${lessons.findIndex((l) => l.id === galleryKey) + 1}`
        }
        onPick={pickFromGallery}
        onBack={backFromGallery}
        onClose={close}
      />
      <ComingSoonModal open={comingSoon && exploring} onBack={close} />
      <JunctionModal
        junction={junction}
        backLabel={fromGallery ? "Back to the six junctions" : "Back to the map"}
        onBack={backFromJunction}
        onClose={close}
      />
    </div>
  );
}
