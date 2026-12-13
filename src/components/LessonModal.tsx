import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import { useMemo, useState } from "react";

import { backButton } from "@/components/MoreModal";
import { LessonScene } from "@/components/scenes/LessonScene";
import { DrawingOrStreetView } from "@/components/StreetView";
import { SceneContext } from "@/components/scenes/primitives";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Lesson } from "@/lib/lessons";
import { cn } from "@/lib/utils";

const legend = [
  { label: "Bikes moving", swatch: "bg-(--scene-flow-bike)" },
  { label: "Cars moving", swatch: "bg-(--scene-flow-car)" },
  { label: "Waits here", swatch: "bg-(--scene-flow-wait) border border-foreground" },
  { label: "You", swatch: "bg-(--scene-you) border border-foreground rounded-full" },
];

function LessonBody({
  intersection,
  step,
  total,
  onNext,
  onMore,
}: {
  intersection: Lesson;
  step: number;
  total: number;
  onNext?: (() => void) | undefined;
  onMore: () => void;
}) {
  const [active, setActive] = useState<string | null>(null);
  const ctx = useMemo(
    () => ({ parts: intersection.parts, active, setActive }),
    [intersection.parts, active],
  );

  return (
    <div className="grid gap-0 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="bg-muted p-4 sm:p-6">
        <DrawingOrStreetView
          lat={intersection.lat}
          lng={intersection.lng}
          name={intersection.location}
        >
          <SceneContext.Provider value={ctx}>
            <LessonScene scene={intersection.scene} title={intersection.title} />
          </SceneContext.Provider>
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
          Simplified teaching drawing. You'll see real junction layouts on the full map.
        </p>
      </div>

      <div className="flex min-w-0 flex-col gap-4 p-5 sm:p-6">
        <DialogHeader>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Step {step} of {total} · {intersection.dutch}
          </p>
          <DialogTitle className="font-display text-2xl leading-tight sm:text-3xl">
            {intersection.title}
          </DialogTitle>
          <DialogDescription className="text-sm">
            <span className="font-medium text-foreground">{intersection.location}.</span>{" "}
            {intersection.intro}
          </DialogDescription>
        </DialogHeader>

        <p className="text-sm font-medium text-primary">
          Roll over a letter in the drawing, or pick one below. The numbers show who goes first.
        </p>

        <ol className="flex flex-col gap-2">
          {intersection.parts.map((part, i) => {
            const isActive = active === part.id;
            return (
              <li key={part.id}>
                <button
                  type="button"
                  aria-expanded={isActive}
                  onMouseEnter={() => setActive(part.id)}
                  onFocus={() => setActive(part.id)}
                  onClick={() => setActive(part.id)}
                  className={cn(
                    "w-full rounded-lg border-2 px-3 py-2 text-left transition-colors",
                    isActive
                      ? "border-foreground bg-secondary text-secondary-foreground"
                      : "border-border bg-card hover:border-foreground",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-card font-display text-xs font-extrabold">
                      {String.fromCharCode(65 + i)}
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

        <section
          aria-labelledby="lesson-order"
          className="rounded-lg border-2 border-foreground bg-card px-4 py-3"
        >
          <h3 id="lesson-order" className="font-display text-base font-extrabold">
            Who goes first
          </h3>
          <ol className="mt-2 flex flex-col gap-1.5 text-sm">
            {intersection.order.map((item, i) => (
              <li key={item} className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary font-display text-xs font-extrabold text-primary-foreground">
                  {i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="rounded-lg bg-primary px-4 py-3 text-primary-foreground">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Remember</p>
          <p className="text-sm font-medium">{intersection.takeaway}</p>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <Button variant="outline" onClick={onMore} className="border-2 border-foreground">
            <Images className="h-4 w-4" /> See more: six real examples
          </Button>
          {onNext && (
            <Button onClick={onNext}>
              {step < total ? `Next: step ${step + 1}` : "Finish the six steps"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export function LessonModal({
  lesson,
  step,
  total,
  onNext,
  onMore,
  backLabel,
  onBack,
  onClose,
}: {
  lesson: Lesson | null;
  step: number;
  total: number;
  /** left out when the step is opened as an example from the full map */
  onNext?: (() => void) | undefined;
  /** replaces the usual "Back to step ..." */
  backLabel?: string | undefined;
  /** opens real examples of this step's rule */
  onMore: () => void;
  /** to the step before, or back to the list from the first step */
  onBack: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog open={lesson !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="top-[3dvh] max-h-[94dvh] max-w-5xl translate-y-0 gap-0 overflow-y-auto border-2 border-foreground p-0 sm:rounded-2xl">
        <div className="border-b-2 border-foreground px-4 py-2.5 sm:px-6">
          <button type="button" onClick={onBack} className={backButton}>
            <ArrowLeft className="h-4 w-4" />{" "}
            {backLabel ?? (step > 1 ? `Back to step ${step - 1}` : "Back to the steps")}
          </button>
        </div>
        {lesson && (
          <LessonBody
            key={lesson.id}
            intersection={lesson}
            step={step}
            total={total}
            onNext={onNext}
            onMore={onMore}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
