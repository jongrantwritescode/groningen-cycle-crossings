import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import { useMemo } from "react";

import { JunctionBody } from "@/components/JunctionModal";
import { LessonExplainer } from "@/components/LessonExplainer";
import { backButton } from "@/components/MoreModal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useI18n } from "@/hooks/use-i18n";

import type { StepText } from "@/components/JunctionModal";
import type { Lesson } from "@/lib/lessons";

/** One of the six guided steps: first its explainer card, then its own rule text on the real drawing of its junction. */
export function LessonModal({
  lesson,
  step,
  total,
  explaining,
  onShowJunction,
  onNext,
  onMore,
  backLabel,
  onBack,
  onClose,
}: {
  lesson: Lesson | null;
  step: number;
  total: number;
  /** true while the step shows its explainer card, before the real junction */
  explaining: boolean;
  /** moves from the explainer card to the step's real junction */
  onShowJunction: () => void;
  /** left out when the step is opened as an example from the full map */
  onNext?: (() => void) | undefined;
  /** names the screen or pop-up the visitor actually came from */
  backLabel?: string | undefined;
  /** opens real examples of this step's rule */
  onMore: () => void;
  /** returns to the actual previous screen or pop-up */
  onBack: () => void;
  onClose: () => void;
}) {
  const { m, t } = useI18n();
  const text = useMemo<StepText | undefined>(() => {
    if (!lesson) return undefined;
    // the translated text, falling back on the English of lessons.ts; `order` must match `spots`
    const own = m.lessons[lesson.id];
    return {
      eyebrow: t("stepEyebrow", { step, total, dutch: lesson.dutch }),
      title: own?.title ?? lesson.title,
      intro: own?.intro ?? lesson.intro,
      order: own?.order.length === lesson.order.length ? own.order : lesson.order,
      takeaway: own?.takeaway ?? lesson.takeaway,
      spots: lesson.spots,
    };
  }, [lesson, step, total, m, t]);

  return (
    <Dialog open={lesson !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="top-[3dvh] max-h-[94dvh] max-w-5xl translate-y-0 gap-0 overflow-y-auto border p-0 shadow-pop sm:rounded-xl">
        <div className="border-b px-4 py-2.5 sm:px-6">
          <button type="button" onClick={onBack} className={backButton}>
            <ArrowLeft className="h-4 w-4" /> {backLabel ?? t("backToSteps")}
          </button>
        </div>
        {lesson && explaining && text && (
          <LessonExplainer
            key={lesson.id}
            lesson={lesson}
            eyebrow={text.eyebrow}
            title={text.title}
            onShowJunction={onShowJunction}
          />
        )}
        {lesson && !explaining && (
          <JunctionBody
            key={lesson.id}
            junction={lesson.junction}
            step={text}
            footer={
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <Button
                  variant="outline"
                  onClick={onMore}
                  className="border-[1.5px] border-primary bg-card font-bold text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Images className="h-4 w-4" /> {t("seeMoreExamples")}
                </Button>
                {onNext && (
                  <Button onClick={onNext} className="font-bold">
                    {step < total ? t("nextStep", { step: step + 1 }) : t("finishSteps")}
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
