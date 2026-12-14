import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import { useMemo } from "react";

import { JunctionBody, type StepText } from "@/components/JunctionModal";
import { backButton } from "@/components/MoreModal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { Lesson } from "@/lib/lessons";

/** One of the six guided steps: its own rule text on the real drawing of its junction. */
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
  const text = useMemo<StepText | undefined>(
    () =>
      lesson
        ? {
            eyebrow: `Step ${step} of ${total} · ${lesson.dutch}`,
            title: lesson.title,
            intro: lesson.intro,
            order: lesson.order,
            takeaway: lesson.takeaway,
            spots: lesson.spots,
          }
        : undefined,
    [lesson, step, total],
  );

  return (
    <Dialog open={lesson !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="top-[3dvh] max-h-[94dvh] max-w-5xl translate-y-0 gap-0 overflow-y-auto border p-0 shadow-pop sm:rounded-xl">
        <div className="border-b px-4 py-2.5 sm:px-6">
          <button type="button" onClick={onBack} className={backButton}>
            <ArrowLeft className="h-4 w-4" />{" "}
            {backLabel ?? (step > 1 ? `Back to step ${step - 1}` : "Back to the steps")}
          </button>
        </div>
        {lesson && (
          <JunctionBody
            key={lesson.id}
            junction={lesson.junction}
            step={text}
            footer={
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  variant="outline"
                  onClick={onMore}
                  className="border-[1.5px] border-primary bg-card font-bold text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Images className="h-4 w-4" /> See more: six real examples
                </Button>
                {onNext && (
                  <Button onClick={onNext} className="font-bold">
                    {step < total ? `Next: step ${step + 1}` : "Finish the six steps"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            }
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
