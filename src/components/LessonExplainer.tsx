import { ArrowRight, ExternalLink } from "lucide-react";

import { LessonSketch } from "@/components/LessonSketch";
import { PriorityDiamond } from "@/components/PriorityDiamond";
import { Button } from "@/components/ui/button";
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useI18n } from "@/hooks/use-i18n";
import { LINK_LANGUAGE } from "@/lib/lessons";
import { safeExternalHref } from "@/lib/safe-url";

import type { Lesson } from "@/lib/lessons";

/** LessonExplainer - A step's first page: what the thing is, an example sketch, a tip for remembering it and links to read more. */

const sectionHeading = "text-xs font-bold uppercase tracking-widest text-muted-foreground";

export function LessonExplainer({
  lesson,
  eyebrow,
  title,
  onShowJunction,
}: {
  lesson: Lesson;
  eyebrow: string;
  title: string;
  onShowJunction: () => void;
}) {
  const { m, t } = useI18n();
  // the translated text, falling back on the English of lessons.ts
  const own = m.lessons[lesson.id];
  const looks = own?.looks ?? lesson.looks;
  const purpose = own?.purpose ?? lesson.purpose;
  const tip = own?.tip ?? lesson.tip;
  const sketchAlt = own?.sketchAlt ?? lesson.sketchAlt;

  return (
    // on narrow screens the heading comes first, then the sketch, then the text
    <div className="grid gap-0 md:grid-cols-2 md:grid-rows-[auto_1fr]">
      <DialogHeader className="px-5 pt-5 sm:px-6 sm:pt-6 md:col-start-2 md:row-start-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <DialogTitle className="font-display text-2xl leading-tight sm:text-3xl">
          {title}
        </DialogTitle>
      </DialogHeader>

      <div className="mt-4 bg-muted p-4 sm:p-6 md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0">
        <figure className="relative overflow-hidden rounded-lg border bg-card shadow-pop">
          <LessonSketch id={lesson.id} label={sketchAlt} />
          <figcaption className="absolute left-2 top-2 rounded-md bg-card/90 px-2 py-1 text-xs font-semibold text-muted-foreground">
            {t("sketchLabel")}
          </figcaption>
        </figure>
        <div className="mt-4 flex gap-3 rounded-lg bg-callout px-4 py-3 text-callout-foreground">
          <PriorityDiamond className="mt-0.5 h-6 w-6" />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest">{t("explainerTip")}</p>
            <p className="text-sm font-medium">{tip}</p>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4 p-5 sm:p-6 md:col-start-2 md:row-start-2">
        <section>
          <h3 className={sectionHeading}>{t("explainerLooks")}</h3>
          <DialogDescription className="mt-1 text-sm text-foreground">{looks}</DialogDescription>
        </section>
        <section>
          <h3 className={sectionHeading}>{t("explainerPurpose")}</h3>
          <p className="mt-1 text-sm">{purpose}</p>
        </section>
        <section>
          <h3 className={sectionHeading}>{t("readMore")}</h3>
          <ul className="mt-1 space-y-1 text-sm">
            {lesson.links.map((link) => (
              <li key={link.url}>
                <a
                  href={safeExternalHref(link.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-2"
                >
                  {link.title} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{t("opensNewTab")}</span>
                </a>
                <span className="text-muted-foreground">
                  {" · "}
                  {link.language === LINK_LANGUAGE.dutch
                    ? t("wikipediaDutch")
                    : t("wikipediaEnglish")}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <div className="mt-auto flex justify-end pt-2">
          <Button onClick={onShowJunction} className="font-bold">
            {t("realJunction")} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
