import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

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
import { fetchJunction, type JunctionSummary } from "@/lib/junctions";
import { kinds, parts, type PartId } from "@/lib/rules";
import { buildScene, SIZE } from "@/lib/scene-model";
import { cn } from "@/lib/utils";

const legend = [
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
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["junction", junction.id],
    queryFn: () => fetchJunction(junction.id),
    staleTime: Infinity,
  });
  const model = useMemo(() => {
    if (!data) return null;
    const built = buildScene(data);
    if (!step) return built;
    // a step places its own priority numbers, matching its "Who goes first" list
    const order = step.spots.flatMap((spots, i) =>
      spots.map(([x, y]) => ({
        n: i + 1,
        x: SIZE / 2 + x * built.scale,
        y: SIZE / 2 + y * built.scale,
      })),
    );
    return { ...built, order };
  }, [data, step]);
  const kind = kinds[junction.kind];

  return (
    <div className="grid gap-0 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="bg-muted p-4 sm:p-6">
        <DrawingOrStreetView
          lat={junction.lat}
          lng={junction.lng}
          {...(data ? { radius: data.r } : {})}
          {...(model
            ? {
                mapOverlay: (
                  <JunctionScene model={model} name={junction.name} active={active} overlay />
                ),
              }
            : {})}
          name={junction.name}
        >
          {model ? (
            <JunctionScene
              model={model}
              name={junction.name}
              active={active}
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
        <p className="mt-3 text-xs text-muted-foreground">
          North is up. Moving arrows show the direction of traffic. Drawn from the real street
          layout; markings that aren't recorded in the map data don't appear. ©{" "}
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

        {model && (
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
                        "w-full rounded-lg border-2 px-3 py-2 text-left transition-colors",
                        isActive
                          ? "border-foreground bg-secondary text-secondary-foreground"
                          : "border-border bg-card hover:border-foreground",
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-card font-display text-xs font-extrabold">
                          {badge.letter}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold leading-tight">{part.label}</span>
                          <span className="block text-xs italic opacity-75">{part.dutch}</span>
                        </span>
                      </span>
                      {isActive && <span className="mt-2 block text-sm">{part.description}</span>}
                    </button>
                  </li>
                );
              })}
            </ol>
          </>
        )}

        <section
          aria-labelledby="who-goes-first"
          className="rounded-lg border-2 border-foreground bg-card px-4 py-3"
        >
          <h3 id="who-goes-first" className="font-display text-base font-extrabold">
            Who goes first
          </h3>
          {model && model.order.length > 0 && (
            <p className="mt-1 text-xs text-muted-foreground">
              {step
                ? "The numbers in the drawing show where each one is."
                : "The numbers in the drawing show this at each row of shark teeth."}
            </p>
          )}
          <ol className="mt-2 flex flex-col gap-1.5 text-sm">
            {(step?.order ?? kind.order).map((entry, i) => (
              <li key={entry} className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary font-display text-xs font-extrabold text-primary-foreground">
                  {i + 1}
                </span>
                <span>{entry}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-auto rounded-lg bg-primary px-4 py-3 text-primary-foreground">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Remember</p>
          <p className="text-sm font-medium">{step?.takeaway ?? kind.takeaway}</p>
        </div>
        {footer}
      </div>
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
      <DialogContent className="top-[3dvh] max-h-[94dvh] max-w-5xl translate-y-0 gap-0 overflow-y-auto border-2 border-foreground p-0 sm:rounded-2xl">
        <div className="border-b-2 border-foreground px-4 py-2.5 sm:px-6">
          <button type="button" onClick={onBack} className={backButton}>
            <ArrowLeft className="h-4 w-4" /> {backLabel}
          </button>
        </div>
        {junction && <JunctionBody key={junction.id} junction={junction} />}
      </DialogContent>
    </Dialog>
  );
}
