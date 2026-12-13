import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Images } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import { ComingSoonModal } from "@/components/ComingSoonModal";
import { GroningenMap, type MapPin } from "@/components/GroningenMap";
import { JunctionModal } from "@/components/JunctionModal";
import { LessonModal } from "@/components/LessonModal";
import { MoreModal } from "@/components/MoreModal";
import {
  featured,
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
  validateSearch: (search: Record<string, unknown>): { view?: "explore" } =>
    search["view"] === "explore" ? { view: "explore" } : {},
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
  lat: l.lat,
  lng: l.lng,
  title: `Step ${i + 1}: ${l.title}`,
  tone: "step",
  size: "step",
  label: String(i + 1),
}));
const featuredIds = new Set(featured.map((j) => j.id));
const junctionPins: MapPin[] = junctions.map((j) => ({
  id: j.id,
  lat: j.lat,
  lng: j.lng,
  title: j.name,
  tone: j.kind,
  size: featuredIds.has(j.id) ? "big" : "small",
}));

const actionLink =
  "inline-flex items-center justify-center gap-2 rounded-lg border-2 border-foreground px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-pop";
const tab =
  "rounded-full px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors sm:px-4";
const tabOn = "bg-primary text-primary-foreground";
const tabOff = "text-foreground hover:bg-muted";

function Logo() {
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect width={64} height={64} rx={16} className="fill-primary" />
      <path d="M8 22h14l-7 20zM25 22h14l-7 20zM42 22h14l-7 20z" className="fill-primary-foreground" />
    </svg>
  );
}

function Index() {
  const { view } = Route.useSearch();
  const exploring = view === "explore";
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
    exploring || galleryKey === null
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

  const stepIndex = exploring ? -1 : lessons.findIndex((l) => l.id === openId);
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
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b-2 border-foreground px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Logo />
          <div className="min-w-0">
            <p className="font-display text-xl font-extrabold leading-none">Fietswijs</p>
            <p className="truncate text-xs text-muted-foreground">Bike-wise in Groningen</p>
          </div>
        </div>

        <nav
          aria-label="Views"
          className="order-last flex w-full justify-center gap-1 rounded-full border-2 border-foreground bg-card p-1 md:order-none md:w-auto"
        >
          <Link
            to="/"
            search={{}}
            onClick={close}
            aria-current={exploring ? undefined : "page"}
            className={cn(tab, exploring ? tabOff : tabOn)}
          >
            Learn the basics
          </Link>
          <Link
            to="/"
            search={{ view: "explore" }}
            onClick={close}
            aria-current={exploring ? "page" : undefined}
            className={cn(tab, exploring ? tabOn : tabOff)}
          >
            Explore the full map
          </Link>
        </nav>

        <p className="shrink-0 rounded-full border-2 border-foreground bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
          {exploring
            ? `${[...junctions, ...minor].filter((j) => visited.has(j.id)).length} explored`
            : `${stepsDone}/${lessons.length} steps`}
        </p>
      </header>

      <main className="grid flex-1 gap-5 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        {exploring ? (
          <section className="flex min-w-0 flex-col gap-5">
            <div>
              <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
                Now explore the real thing.
              </h1>
              <p className="mt-3 text-sm text-muted-foreground">
                Every dot on the map is a real junction in Groningen — and you can click any other
                crossing of streets too. Click one to see how it is laid out, which way traffic flows, and what each lane and marking means.
              </p>
            </div>

            <ul
              className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs"
              aria-label="What the dot colours mean"
            >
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
                          <span className="block truncate font-semibold leading-tight">
                            {j.name}
                          </span>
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
                        {done ? <Check className="h-4 w-4" aria-label="done" /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold leading-tight">{l.title}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          <span className="italic">{l.dutch}</span> · {l.location}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <button
              type="button"
              onClick={() => openGallery("main")}
              className={cn(actionLink, "bg-secondary text-secondary-foreground")}
            >
              <Images className="h-4 w-4" /> See more: six harder junctions
            </button>

            {allDone ? (
              <div className="rounded-xl border-2 border-foreground bg-secondary p-4 text-secondary-foreground shadow-pop">
                <p className="font-display text-lg font-extrabold">All six steps done!</p>
                <p className="mt-1 text-sm">
                  Ready for the real thing? See how {junctions.length} junctions across Groningen
                  are actually laid out.
                </p>
                <Link
                  to="/"
                  search={{ view: "explore" }}
                  className={cn(actionLink, "mt-3 bg-primary text-primary-foreground")}
                >
                  Continue to the full map <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <Link to="/" search={{ view: "explore" }} className={cn(actionLink, "bg-card")}>
                Skip the steps <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </section>
        )}

        <section className="order-first h-[420px] lg:order-none lg:h-auto">
          <GroningenMap
            pins={exploring ? junctionPins : stepPins}
            visited={visited}
            onSelect={open}
            onMapClick={exploring ? clickMap : undefined}
          />
        </section>
      </main>

      <LessonModal
        lesson={lesson}
        step={stepIndex + 1}
        total={lessons.length}
        onNext={nextStep}
        onMore={() => lesson && openGallery(lesson.id)}
        onBack={previousStep}
        onClose={close}
      />
      <MoreModal
        gallery={gallery}
        backLabel={
          galleryKey === "main" || !galleryKey
            ? "Back to the steps"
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
