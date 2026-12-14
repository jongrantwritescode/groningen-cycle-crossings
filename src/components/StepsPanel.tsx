import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Images } from "lucide-react";

import { PriorityDiamond } from "@/components/PriorityDiamond";
import { BikeSpaceKey } from "@/components/SiteChrome";
import { useI18n } from "@/hooks/use-i18n";
import { EXPLORE_VIEW, MAIN_GALLERY_ID } from "@/lib/home-page";
import { showDutch } from "@/lib/i18n";
import { junctions } from "@/lib/junctions";
import { lessons } from "@/lib/lessons";
import { cn } from "@/lib/utils";

import { actionLink, actionOutline, actionPrimary, row } from "./home-styles";

import type { StepsPanelProps } from "./types/StepsPanelProps";

/** StepsPanel - The side panel of the guided steps: the six steps, the gallery and the way on to the map. */
export function StepsPanel({ visited, allDone, onOpen, onOpenGallery }: StepsPanelProps) {
  const { m, t, language } = useI18n();
  return (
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
                onClick={() => onOpen(l.id)}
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
                  <span className="block truncate font-semibold leading-tight">{lessonTitle}</span>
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
        onClick={() => onOpenGallery(MAIN_GALLERY_ID)}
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
            search={{ view: EXPLORE_VIEW }}
            className={cn(actionLink, actionPrimary, "mt-3")}
          >
            {t("continueToMap")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <Link to="/" search={{ view: EXPLORE_VIEW }} className={cn(actionLink, actionOutline)}>
          {t("skipSteps")} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </section>
  );
}
