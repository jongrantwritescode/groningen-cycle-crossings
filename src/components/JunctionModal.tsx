import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";

import { JunctionScene } from "@/components/JunctionScene";
import { DrawingOrStreetView } from "@/components/StreetView";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { backButton } from "@/components/MoreModal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useVisitedProgress } from "@/hooks/use-visited-progress";
import { useOverlayPreferences } from "@/hooks/use-overlay-preferences";
import { useI18n } from "@/hooks/use-i18n";
import { showDutch } from "@/lib/i18n";
import { PriorityDiamond } from "@/components/PriorityDiamond";
import { fetchJunction } from "@/lib/junctions";
import { parts } from "@/lib/rules";
import { buildScene } from "@/lib/scene-model";
import { cn } from "@/lib/utils";

import { ANNOTATION } from "./annotation";

import type { ReactNode } from "react";
import type { Annotation } from "@/components/JunctionScene";
import type { I18n } from "@/hooks/use-i18n";
import type { JunctionSummary } from "@/lib/junctions";
import type { PartId } from "@/lib/rules";
import type { Badge, SceneModel } from "@/lib/scene-model";
import type { OverlayPreferences } from "@/lib/overlay-preferences";
import type { StepText } from "./types/StepText";

/** JunctionModal - The detail pop-up for one junction: its drawing, map and street view, the rule text, and the overlay switches. */
export type { StepText } from "./types/StepText";

const legend = [
  { label: "legendYou", swatch: "bg-(--scene-you) border border-foreground" },
  { label: "legendBikes", swatch: "bg-(--scene-flow-bike)" },
  { label: "legendCars", swatch: "bg-(--scene-flow-car)" },
  { label: "legendBikeSpace", swatch: "bg-(--scene-bikepath)" },
  { label: "legendRoad", swatch: "bg-(--scene-asphalt)" },
  { label: "legendFootpath", swatch: "bg-(--scene-pavement) border border-border" },
] as const;
function SaveNotices({
  overlaySaveFailed,
  visitSaveFailed,
}: {
  overlaySaveFailed: boolean;
  visitSaveFailed: boolean;
}) {
  const { t } = useI18n();
  return (
    <>
      {overlaySaveFailed && (
        <p role="status" className="mb-3 text-xs text-muted-foreground">
          {t("switchesSaveFailed")}
        </p>
      )}
      {visitSaveFailed && (
        <p role="status" className="mb-3 text-xs text-muted-foreground">
          {t("visitSaveFailed")}
        </p>
      )}
    </>
  );
}

function OverlaySwitches({
  preferences,
  change,
}: {
  preferences: OverlayPreferences;
  change: (key: keyof OverlayPreferences, enabled: boolean) => void;
}) {
  const { t } = useI18n();
  const controlsId = useId();
  return (
    <div
      role="group"
      aria-label={t("overlayVisibility")}
      className="mb-3 grid w-full grid-cols-2 gap-3 py-1"
    >
      <label
        htmlFor={`${controlsId}-annotations`}
        className="flex items-center gap-2 text-sm font-semibold"
      >
        <Switch
          id={`${controlsId}-annotations`}
          checked={preferences.annotations}
          onCheckedChange={(enabled) => change("annotations", enabled)}
        />
        {t("annotations")}
      </label>
      <label
        htmlFor={`${controlsId}-traffic`}
        className="flex items-center gap-2 text-sm font-semibold"
      >
        <Switch
          id={`${controlsId}-traffic`}
          checked={preferences.traffic}
          onCheckedChange={(enabled) => change("traffic", enabled)}
        />
        {t("traffic")}
      </label>
    </div>
  );
}

function DrawingPending({
  isPending,
  isError,
  refetch,
}: {
  isPending: boolean;
  isError: boolean;
  refetch: () => unknown;
}) {
  const { t } = useI18n();
  return (
    <div className="flex aspect-square items-center justify-center bg-card p-6 text-center text-sm text-muted-foreground">
      {isPending && t("drawingLoading")}
      {isError && (
        <span>
          {t("drawingFailed")}{" "}
          <button
            type="button"
            className="font-semibold text-primary underline"
            onClick={() => refetch()}
          >
            {t("tryAgain")}
          </button>
        </span>
      )}
    </div>
  );
}

function LegendAndTakeaway({ takeaway }: { takeaway: string }) {
  const { t } = useI18n();
  return (
    <>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
        {legend.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <span className={cn("inline-block h-2.5 w-5 rounded-sm", item.swatch)} />
            {t(item.label)}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex gap-3 rounded-lg bg-callout px-4 py-3 text-callout-foreground">
        <PriorityDiamond className="mt-0.5 h-6 w-6" />
        <div>
          <p className="text-xs font-bold uppercase tracking-widest">{t("remember")}</p>
          <p className="text-sm font-medium">{takeaway}</p>
        </div>
      </div>
    </>
  );
}

function JunctionHeading({
  junction,
  step,
  kind,
}: {
  junction: JunctionSummary;
  step: StepText | undefined;
  kind: I18n["m"]["kinds"][JunctionSummary["kind"]];
}) {
  return (
    <DialogHeader>
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        {step?.eyebrow ?? kind.label}
      </p>
      <DialogTitle className="font-display text-2xl leading-tight sm:text-3xl">
        {step?.title ?? junction.name}
      </DialogTitle>
      <DialogDescription className="text-sm">
        {step ? (
          <>
            <span className="font-medium text-foreground">{junction.name}.</span> {step.intro}
          </>
        ) : (
          kind.intro
        )}
      </DialogDescription>
    </DialogHeader>
  );
}

function MarkingList({
  badges,
  active,
  setActive,
}: {
  badges: Badge[];
  active: PartId | null;
  setActive: (part: PartId) => void;
}) {
  const { m, t, language } = useI18n();
  return (
    <>
      <p className="text-sm font-medium text-primary">{t("markingsHint")}</p>
      <ol className="flex flex-col gap-2">
        {badges.map((badge) => {
          const part = { ...parts[badge.part], ...m.parts[badge.part] };
          const isActive = active === badge.part;
          return (
            <li key={badge.part}>
              <button
                type="button"
                aria-expanded={isActive}
                onMouseEnter={() => setActive(badge.part)}
                onFocus={() => setActive(badge.part)}
                onClick={() => setActive(badge.part)}
                className={cn(
                  "w-full rounded-lg border px-3 py-2 text-left transition-colors",
                  isActive
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "bg-card hover:border-primary",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-card font-display text-xs font-extrabold">
                    {badge.letter}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-tight">{part.label}</span>
                    {showDutch(language, part.label, part.dutch) && (
                      <span className="block text-xs italic opacity-75" lang="nl">
                        {part.dutch}
                      </span>
                    )}
                  </span>
                </span>
                {isActive && <span className="mt-2 block text-sm">{part.description}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function PriorityList({
  order,
  numbersNote,
}: {
  order: readonly string[];
  /** the line that explains the numbers in the drawing, when it has any */
  numbersNote: string | null;
}) {
  const { t } = useI18n();
  return (
    <section aria-labelledby="who-goes-first" className="overflow-hidden rounded-lg border bg-card">
      <h3
        id="who-goes-first"
        className="bg-order px-4 py-2 font-display text-base font-extrabold text-order-foreground"
      >
        {t("whoGoesFirst")}
      </h3>
      <div className="px-4 py-3">
        {numbersNote !== null && <p className="text-xs text-muted-foreground">{numbersNote}</p>}
        <ol className="mt-2 flex flex-col gap-1.5 text-sm">
          {order.map((entry, i) => (
            <li key={entry} className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-order font-display text-xs font-extrabold text-order-foreground">
                {i + 1}
              </span>
              <span>{entry}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function AnnotationTabs({
  annotation,
  setAnnotation,
  model,
  active,
  setActive,
  order,
  numbersNote,
}: {
  annotation: Annotation;
  setAnnotation: (annotation: Annotation) => void;
  model: SceneModel | null;
  active: PartId | null;
  setActive: (part: PartId) => void;
  order: readonly string[];
  numbersNote: string | null;
}) {
  const { t } = useI18n();
  return (
    <Tabs
      value={annotation}
      onValueChange={(value) => {
        if (value === ANNOTATION.markings || value === ANNOTATION.priority) setAnnotation(value);
      }}
    >
      <TabsList aria-label={t("annotations")} className="grid h-auto w-full grid-cols-2 border p-1">
        <TabsTrigger
          value="markings"
          className="py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
        >
          {t("markings")}
        </TabsTrigger>
        <TabsTrigger
          value="priority"
          className="py-2 data-[state=active]:bg-order data-[state=active]:text-order-foreground"
        >
          {t("priority")}
        </TabsTrigger>
      </TabsList>
      <TabsContent value={annotation} className="mt-4 flex flex-col gap-4">
        {annotation === ANNOTATION.markings && model && (
          <MarkingList badges={model.badges} active={active} setActive={setActive} />
        )}

        {annotation === ANNOTATION.priority && (
          <PriorityList order={order} numbersNote={numbersNote} />
        )}
      </TabsContent>
    </Tabs>
  );
}

export function JunctionBody({
  junction,
  step,
  footer,
}: {
  junction: JunctionSummary;
  step?: StepText | undefined;
  footer?: ReactNode;
}) {
  const { m, t } = useI18n();
  const [active, setActive] = useState<PartId | null>(null);
  const [annotation, setAnnotation] = useState<Annotation>(ANNOTATION.markings);
  const { preferences, change, saveFailed: overlaySaveFailed } = useOverlayPreferences();
  const showAnnotations = preferences.annotations;
  const showTraffic = preferences.traffic;
  const { visit, saveFailed } = useVisitedProgress();
  useEffect(() => {
    visit(junction.id);
  }, [junction.id, visit]);
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["junction", junction.id],
    queryFn: () => fetchJunction(junction.id),
    staleTime: Infinity,
  });
  const model = useMemo(() => {
    if (!data) return null;
    return buildScene(data, step?.spots);
  }, [data, step]);
  const kind = m.kinds[junction.kind];
  const shownActive = showAnnotations && annotation === ANNOTATION.markings ? active : null;
  const numbersNote =
    model && model.order.length > 0 ? (step ? t("numbersStep") : t("numbersTeeth")) : null;
  const scene = (overlay: boolean) =>
    model && (
      <JunctionScene
        model={model}
        name={junction.name}
        active={shownActive}
        annotation={annotation}
        showAnnotations={showAnnotations}
        showTraffic={showTraffic}
        {...(overlay ? { overlay } : { onActivate: setActive })}
      />
    );

  return (
    <div className="grid gap-0 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="bg-muted p-4 sm:p-6">
        <SaveNotices overlaySaveFailed={overlaySaveFailed} visitSaveFailed={saveFailed} />
        <DrawingOrStreetView
          lat={junction.lat}
          lng={junction.lng}
          {...(data ? { radius: data.r } : {})}
          {...(model ? { mapOverlay: scene(true) } : {})}
          name={junction.name}
          controls={<OverlaySwitches preferences={preferences} change={change} />}
        >
          {scene(false) || (
            <DrawingPending isPending={isPending} isError={isError} refetch={refetch} />
          )}
        </DrawingOrStreetView>
        <LegendAndTakeaway takeaway={step?.takeaway ?? kind.takeaway} />
        {footer}
      </div>

      <div className="flex min-w-0 flex-col gap-4 p-5 sm:p-6">
        <JunctionHeading junction={junction} step={step} kind={kind} />
        <AnnotationTabs
          annotation={annotation}
          setAnnotation={setAnnotation}
          model={model}
          active={active}
          setActive={setActive}
          order={step?.order ?? kind.order}
          numbersNote={numbersNote}
        />
      </div>
      <p className="border-t px-5 py-4 text-xs text-muted-foreground md:col-span-2 sm:px-6">
        {t("drawingCredit")}{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          {t("osmContributors")}
        </a>
      </p>
    </div>
  );
}

export function JunctionModal({
  junction,
  backLabel,
  onBack,
  onClose,
}: {
  junction: JunctionSummary | null;
  backLabel: string;
  onBack: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog open={junction !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="top-[3dvh] max-h-[94dvh] max-w-5xl translate-y-0 gap-0 overflow-y-auto border p-0 shadow-pop sm:rounded-xl">
        <div className="border-b px-4 py-2.5 sm:px-6">
          <button type="button" onClick={onBack} className={backButton}>
            <ArrowLeft className="h-4 w-4" /> {backLabel}
          </button>
        </div>
        {junction && <JunctionBody key={junction.id} junction={junction} />}
      </DialogContent>
    </Dialog>
  );
}
