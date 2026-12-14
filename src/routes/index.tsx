import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useMemo, useReducer, useState } from "react";

import { ComingSoonModal } from "@/components/ComingSoonModal";
import { ExplorePanel } from "@/components/ExplorePanel";
import { GroningenMap } from "@/components/GroningenMap";
import { backLabelFor } from "@/components/home-back-label";
import { JunctionModal } from "@/components/JunctionModal";
import { LessonModal } from "@/components/LessonModal";
import { MoreModal } from "@/components/MoreModal";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { StepsPanel } from "@/components/StepsPanel";
import { useI18n } from "@/hooks/use-i18n";
import { useVisitedProgress } from "@/hooks/use-visited-progress";
import { fetchBikeLayer } from "@/lib/bike-network";
import { EXPLORE_VIEW, galleryFor, junctionById, kindOrder } from "@/lib/home-page";
import { fetchMinorJunctions, junctions, nearestJunction } from "@/lib/junctions";
import { lessons } from "@/lib/lessons";
import { MODAL_ACTION, MODAL_TYPE, modalHistory, topIdOfType } from "@/lib/modal-history";

import type { MapLine, MapPin } from "@/components/GroningenMap";
import type { JunctionKind } from "@/lib/junctions";

/** The home page: the six guided steps, or the full map of junctions to explore. */

const title = "Fietswijs — learn Dutch bike rules on a map of Groningen";
const description =
  "Six quick steps teach you Dutch cycling rules on a map of Groningen — then explore the real layout of junctions all over the city.";

export const Route = createFileRoute("/")({
  // "explore" is the full map; without it the visitor is on the six guided steps
  // "kind" narrows the dots on the full map to one kind of junction
  validateSearch: (
    search: Record<string, unknown>,
  ): { view?: typeof EXPLORE_VIEW; kind?: JunctionKind } => {
    if (search["view"] !== EXPLORE_VIEW) return {};
    const kind = kindOrder.find((k) => k === search["kind"]);
    return kind ? { view: EXPLORE_VIEW, kind } : { view: EXPLORE_VIEW };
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

const junctionPins: MapPin[] = junctions.map((j) => ({
  id: j.id,
  lat: j.lat,
  lng: j.lng,
  title: j.name,
  tone: j.kind,
  size: "small",
}));

/** The modal before the current one in the history, which Back returns to. */
const PREVIOUS_ENTRY = -2;

function Index() {
  const i18n = useI18n();
  const { m, t } = i18n;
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
  const exploring = view === EXPLORE_VIEW;
  const pins = useMemo(
    () => (exploring ? junctionPins.filter((pin) => !filter || pin.tone === filter) : stepPins),
    [exploring, filter, stepPins],
  );
  const [history, dispatchModal] = useReducer(modalHistory, []);
  const openId = topIdOfType(history, MODAL_TYPE.detail);
  const explainerId = topIdOfType(history, MODAL_TYPE.explainer);
  const galleryKey = topIdOfType(history, MODAL_TYPE.gallery);
  const backLabel = backLabelFor(i18n, history.at(PREVIOUS_ENTRY), exploring);
  const back = () => dispatchModal({ type: MODAL_ACTION.back });
  const { visited, visit, saveFailed } = useVisitedProgress();

  // a step opens on its explainer card; anything else opens straight on its junction
  const open = useCallback(
    (id: string) => {
      const lesson = lessons.find((l) => l.id === id);
      const type = lesson ? MODAL_TYPE.explainer : MODAL_TYPE.detail;
      dispatchModal({ type: MODAL_ACTION.open, modal: { type, id } });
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
    dispatchModal({ type: MODAL_ACTION.close });
    setComingSoon(false);
  }, []);
  const openGallery = (id: string) => {
    dispatchModal({ type: MODAL_ACTION.open, modal: { type: MODAL_TYPE.gallery, id } });
  };

  const stepIndex = lessons.findIndex((l) => l.id === (explainerId ?? openId));
  const lesson = lessons[stepIndex] ?? null;
  const junction = lesson ? null : junctionById(openId, minor);
  const stepsDone = useMemo(() => lessons.filter((l) => visited.has(l.id)).length, [visited]);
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
          <ExplorePanel filter={filter} onOpen={open} />
        ) : (
          <StepsPanel
            visited={visited}
            allDone={stepsDone === lessons.length}
            onOpen={open}
            onOpenGallery={openGallery}
          />
        )}

        <section className="order-first h-[420px] lg:sticky lg:top-6 lg:order-none lg:h-[calc(100dvh-3rem)]">
          <GroningenMap
            pins={pins}
            lines={lines}
            frame={exploring ? "explore" : "steps"}
            autoFit={false}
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
        explaining={explainerId !== null}
        onShowJunction={() =>
          lesson &&
          dispatchModal({
            type: MODAL_ACTION.open,
            modal: { type: MODAL_TYPE.detail, id: lesson.id },
          })
        }
        onNext={exploring ? undefined : nextStep}
        backLabel={backLabel}
        onMore={() => lesson && openGallery(lesson.id)}
        onBack={back}
        onClose={close}
      />
      <MoreModal
        gallery={galleryFor(galleryKey)}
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
