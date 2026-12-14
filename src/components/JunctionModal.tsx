import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useEffect, useId, useMemo, useState, type ReactNode } from "react";

import { JunctionScene, type Annotation } from "@/components/JunctionScene";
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
import { PriorityDiamond } from "@/components/PriorityDiamond";
import { fetchJunction, type JunctionSummary } from "@/lib/junctions";
import { kinds, parts, type PartId } from "@/lib/rules";
import { buildScene } from "@/lib/scene-model";
import { cn } from "@/lib/utils";

const legend = [
  { label: "You", swatch: "bg-(--scene-you) border border-foreground" },
  { label: "Bikes", swatch: "bg-(--scene-flow-bike)" },
  { label: "Cars", swatch: "bg-(--scene-flow-car)" },
  { label: "Bike space", swatch: "bg-(--scene-bikepath)" },
  { label: "Road", swatch: "bg-(--scene-asphalt)" },
  { label: "Footpath", swatch: "bg-(--scene-pavement) border border-border" },
];

/** What a guided step says about its junction, in place of the general text for that kind. */
export type StepText = {
  eyebrow: string;
  title: string;
  intro: string;
  order: string[];
  takeaway: string;
  /** metres from the centre (x east, y south), per entry of `order` */
  spots: [number, number][][];
};

export function JunctionBody({
  junction,
  step,
  footer,
}: {
  junction: JunctionSummary;
  step?: StepText | undefined;
  footer?: ReactNode;
}) {
  const [active, setActive] = useState<PartId | null>(null);
  const [annotation, setAnnotation] = useState<Annotation>("markings");
  const { preferences, change, saveFailed: overlaySaveFailed } = useOverlayPreferences();
  const showAnnotations = preferences.annotations;
  const showTraffic = preferences.traffic;
  const controlsId = useId();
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
  const kind = kinds[junction.kind];

  return (
    <div className="grid gap-0 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="bg-muted p-4 sm:p-6">
        {overlaySaveFailed && (
          <p role="status" className="mb-3 text-xs text-muted-foreground">
            This browser couldn't save your switch choices for other pop-ups or your next visit.
          </p>
        )}
        {saveFailed && (
          <p role="status" className="mb-3 text-xs text-muted-foreground">
            This browser couldn't save this explored junction for your next visit.
          </p>
        )}
        <DrawingOrStreetView
          lat={junction.lat}
          lng={junction.lng}
          {...(data ? { radius: data.r } : {})}
          {...(model
            ? {
                mapOverlay: (
                  <JunctionScene
                    model={model}
                    name={junction.name}
                    active={showAnnotations && annotation === "markings" ? active : null}
                    annotation={annotation}
                    showAnnotations={showAnnotations}
                    showTraffic={showTraffic}
                    overlay
                  />
                ),
              }
            : {})}
          name={junction.name}
          controls={
            <div
              role="group"
              aria-label="Overlay visibility"
              className="mb-3 grid w-full grid-cols-2 gap-3 py-1"
            >
              <label
                htmlFor={`${controlsId}-annotations`}
                className="flex items-center gap-2 text-sm font-semibold"
              >
                <Switch
                  id={`${controlsId}-annotations`}
                  checked={showAnnotations}
                  onCheckedChange={(enabled) => change("annotations", enabled)}
                />
                Annotations
              </label>
              <label
                htmlFor={`${controlsId}-traffic`}
                className="flex items-center gap-2 text-sm font-semibold"
              >
                <Switch
                  id={`${controlsId}-traffic`}
                  checked={showTraffic}
                  onCheckedChange={(enabled) => change("traffic", enabled)}
                />
                Traffic
              </label>
            </div>
          }
        >
          {model ? (
            <JunctionScene
              model={model}
              name={junction.name}
              active={showAnnotations && annotation === "markings" ? active : null}
              annotation={annotation}
              showAnnotations={showAnnotations}
              showTraffic={showTraffic}
              onActivate={setActive}
            />
          ) : (
            <div className="flex aspect-square items-center justify-center bg-card p-6 text-center text-sm text-muted-foreground">
              {isPending && "Drawing the junction…"}
              {isError && (
                <span>
                  This drawing couldn't be loaded.{" "}
                  <button
                    type="button"
                    className="font-semibold text-primary underline"
                    onClick={() => refetch()}
                  >
                    Try again
                  </button>
                </span>
              )}
            </div>
          )}
        </DrawingOrStreetView>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <span className={cn("inline-block h-2.5 w-5 rounded-sm", item.swatch)} />
              {item.label}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex gap-3 rounded-lg bg-callout px-4 py-3 text-callout-foreground">
          <PriorityDiamond className="mt-0.5 h-6 w-6" />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest">Remember</p>
            <p className="text-sm font-medium">{step?.takeaway ?? kind.takeaway}</p>
          </div>
        </div>
        {footer}
      </div>

      <div className="flex min-w-0 flex-col gap-4 p-5 sm:p-6">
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

        <Tabs
          value={annotation}
          onValueChange={(value) => {
            if (value === "markings" || value === "priority") setAnnotation(value);
          }}
        >
          <TabsList aria-label="Annotations" className="grid h-auto w-full grid-cols-2 border p-1">
            <TabsTrigger
              value="markings"
              className="py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Markings
            </TabsTrigger>
            <TabsTrigger
              value="priority"
              className="py-2 data-[state=active]:bg-order data-[state=active]:text-order-foreground"
            >
              Priority
            </TabsTrigger>
          </TabsList>
          <TabsContent value={annotation} className="mt-4 flex flex-col gap-4">
            {annotation === "markings" && model && (
              <>
                <p className="text-sm font-medium text-primary">
                  Roll over a lane, marking or letter in the drawing — or pick one below.
                </p>
                <ol className="flex flex-col gap-2">
                  {model.badges.map((badge) => {
                    const part = parts[badge.part];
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
                              <span className="block font-semibold leading-tight">
                                {part.label}
                              </span>
                              <span className="block text-xs italic opacity-75">{part.dutch}</span>
                            </span>
                          </span>
                          {isActive && (
                            <span className="mt-2 block text-sm">{part.description}</span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}

            {annotation === "priority" && (
              <section
                aria-labelledby="who-goes-first"
                className="overflow-hidden rounded-lg border bg-card"
              >
                <h3
                  id="who-goes-first"
                  className="bg-order px-4 py-2 font-display text-base font-extrabold text-order-foreground"
                >
                  Who goes first
                </h3>
                <div className="px-4 py-3">
                  {model && model.order.length > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {step
                        ? "The numbers in the drawing show where each one is."
                        : "The numbers in the drawing show this at each row of shark teeth."}
                    </p>
                  )}
                  <ol className="mt-2 flex flex-col gap-1.5 text-sm">
                    {(step?.order ?? kind.order).map((entry, i) => (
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
            )}
          </TabsContent>
        </Tabs>
      </div>
      <p className="border-t px-5 py-4 text-xs text-muted-foreground md:col-span-2 sm:px-6">
        North is up. Moving arrows show the direction of traffic; the yellow bike is you, and the
        cars are examples, not live traffic. Drawn from the real street layout; markings that aren't
        recorded in the map data don't appear. ©{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          OpenStreetMap contributors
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
