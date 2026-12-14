import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Images, Info } from "lucide-react";
import { useCallback, useMemo, useReducer, useState } from "react";

import { ComingSoonModal } from "@/components/ComingSoonModal";
import { GroningenMap } from "@/components/GroningenMap";
import { JunctionModal } from "@/components/JunctionModal";
import { LessonModal } from "@/components/LessonModal";
import { MoreModal } from "@/components/MoreModal";
import { PriorityDiamond } from "@/components/PriorityDiamond";
import { BikeSpaceKey, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useI18n } from "@/hooks/use-i18n";
import { useVisitedProgress } from "@/hooks/use-visited-progress";
import { fetchBikeLayer } from "@/lib/bike-network";
import {
  fetchMinorJunctions,
  junctions,
  lessonGalleries,
  mainGallery,
  nearestJunction,
} from "@/lib/junctions";
import { lessons } from "@/lib/lessons";
import { modalHistory } from "@/lib/modal-history";
import { showDutch } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import type { MapLine, MapPin } from "@/components/GroningenMap";
import type { JunctionKind } from "@/lib/junctions";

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
  const { m, t, language } = useI18n();
  const kinds = m.kinds;
  const { view, kind: filter } = Route.useSearch();
  const stepPins = useMemo<MapPin[]>(
    () =>
      lessons.map((l, i) => ({
        id: l.id,
        lat: l.junction.lat,
        lng: l.junction.lng,
        title: t("stepPinTitle", { number: i + 1, title: m.lessons[l.id]?.title ?? l.title }),
        tone: "step",
        size: "step",
        label: String(i + 1),
      })),
    [m, t],
  );
  const exploring = view === "explore";
  const pins = useMemo(
    () => (exploring ? junctionPins.filter((pin) => !filter || pin.tone === filter) : stepPins),
    [exploring, filter, stepPins],
  );
  const [history, dispatchModal] = useReducer(modalHistory, []);
  const currentModal = history.at(-1);
  const openId = currentModal?.type === "detail" ? currentModal.id : null;
  const galleryKey = currentModal?.type === "gallery" ? currentModal.id : null;
  const previousModal = history.at(-2);
  const backLabel = previousModal
    ? previousModal.type === "gallery"
      ? t("backToSixJunctions")
      : t("backToNamed", {
          name: m.lessons[previousModal.id]?.title ?? t("backToTheJunction"),
        })
    : exploring
      ? t("backToMap")
      : t("backToSteps");
  const back = () => dispatchModal({ type: "back" });
  const { visited, visit, saveFailed } = useVisitedProgress();

  const open = useCallback(
    (id: string) => {
      dispatchModal({ type: "open", modal: { type: "detail", id } });
      const lesson = lessons.find((l) => l.id === id);
      visit(id, ...(lesson ? [lesson.junction.id] : []));
    },
    [visit],
  );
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
    dispatchModal({ type: "close" });
    setComingSoon(false);
  }, []);
  const gallery =
    galleryKey === null
      ? null
      : galleryKey === "main"
        ? mainGallery
        : (lessonGalleries[galleryKey] ?? null);
  const openGallery = (id: string) => {
    dispatchModal({ type: "open", modal: { type: "gallery", id } });
  };

  const stepIndex = lessons.findIndex((l) => l.id === openId);
  const lesson = lessons[stepIndex] ?? null;
  const junction = lesson
    ? null
    : (junctions.find((j) => j.id === openId) ?? minor.find((j) => j.id === openId) ?? null);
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
          ? t("exploredCounter", {
              count: [...junctions, ...minor].filter((j) => visited.has(j.id)).length,
            })
          : t("stepsCounter", { done: stepsDone, total: lessons.length })}
      </SiteHeader>
      {saveFailed && (
        <p role="status" className="border-b bg-callout px-4 py-2 text-sm text-callout-foreground">
          {t("progressSaveFailed")}
        </p>
      )}

      <main className="grid flex-1 gap-5 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        {exploring ? (
          <section className="flex min-w-0 flex-col gap-5">
            <div>
              <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
                {t("exploreTitle")}
              </h1>
              <p className="mt-3 text-sm text-muted-foreground">{t("exploreIntro")}</p>
            </div>

            <div>
              <h2 className="font-display text-lg font-extrabold">{t("dotsTitle")}</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {t("dotsHintBefore")}{" "}
                <Info className="inline h-3.5 w-3.5 align-text-bottom" aria-hidden="true" />{" "}
                {t("dotsHintAfter")}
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
                        aria-label={t("exampleLabel", { kind: kinds[kind].label })}
                        title={t("seeWorkedExample")}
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
                  {t("exploredKey")}
                </span>
                {filter && (
                  <Link to="/" search={{ view: "explore" }} className="font-semibold underline">
                    {t("showAllKinds")}
                  </Link>
                )}
              </div>
            </div>

            <label className="flex flex-col gap-1.5 text-sm font-semibold">
              {t("openByName")}
              <select
                value=""
                onChange={(event) => event.target.value && open(event.target.value)}
                className="w-full rounded-lg border bg-card px-3 py-2 text-sm font-normal hover:border-primary"
              >
                <option value="">{t("chooseJunction")}</option>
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
                {t("learnTitle")}
              </h1>
              <p className="mt-3 text-sm text-muted-foreground">{t("learnIntro")}</p>
            </div>

            <ol className="flex flex-col gap-2">
              {lessons.map((l, index) => {
                const done = visited.has(l.id);
                const lessonTitle = m.lessons[l.id]?.title ?? l.title;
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
                        {done ? <Check className="h-4 w-4" aria-label={t("done")} /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold leading-tight">
                          {lessonTitle}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {showDutch(language, lessonTitle, l.dutch) && (
                            <>
                              <span className="italic" lang="nl">
                                {l.dutch}
                              </span>{" "}
                              ·{" "}
                            </>
                          )}
                          {l.junction.name}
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
              <Images className="h-4 w-4" /> {t("seeMoreHarder")}
            </button>

            {allDone ? (
              <div className="rounded-lg bg-callout p-4 text-callout-foreground">
                <p className="flex items-center gap-2 font-display text-lg font-extrabold">
                  <PriorityDiamond className="h-5 w-5" /> {t("allDoneTitle")}
                </p>
                <p className="mt-1 text-sm">{t("allDoneText", { count: junctions.length })}</p>
                <Link
                  to="/"
                  search={{ view: "explore" }}
                  className={cn(actionLink, actionPrimary, "mt-3")}
                >
                  {t("continueToMap")} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <Link to="/" search={{ view: "explore" }} className={cn(actionLink, actionOutline)}>
                {t("skipSteps")} <ArrowRight className="h-4 w-4" />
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
        backLabel={backLabel}
        onMore={() => lesson && openGallery(lesson.id)}
        onBack={back}
        onClose={close}
      />
      <MoreModal
        gallery={gallery}
        backLabel={backLabel}
        onPick={open}
        onBack={back}
        onClose={close}
      />
      <ComingSoonModal open={comingSoon && exploring} onBack={close} />
      <JunctionModal junction={junction} backLabel={backLabel} onBack={back} onClose={close} />
    </div>
  );
}
