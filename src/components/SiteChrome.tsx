import { Link } from "@tanstack/react-router";
import { Languages } from "lucide-react";
import { useId } from "react";

import { PriorityDiamond } from "@/components/PriorityDiamond";
import { useI18n } from "@/hooks/use-i18n";
import { isLanguage, languages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import type { ReactNode } from "react";
import type { SiteTab } from "./types/SiteTab";

export type { SiteTab } from "./types/SiteTab";

const tab =
  "shrink-0 rounded-md px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors sm:px-4";
const tabOn = "bg-card font-extrabold text-primary";
const tabOff = "text-primary-foreground hover:bg-primary-foreground/10";

/** Shark teeth on a blue sign with a white border, like the header it sits in. */
function Logo() {
  return (
    <svg viewBox="0 0 44 44" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect
        x={1.25}
        y={1.25}
        width={41.5}
        height={41.5}
        rx={9}
        strokeWidth={2.5}
        className="fill-primary stroke-primary-foreground"
      />
      <path d="M8 15h8l-4 13zM18 15h8l-4 13zM28 15h8l-4 13z" className="fill-primary-foreground" />
    </svg>
  );
}

/** The site's languages, each named in itself; the choice is kept in this browser. */
function LanguagePicker() {
  const { language, choose, t } = useI18n();
  const id = useId();
  return (
    <div className="flex shrink-0 items-center gap-1.5 text-sm font-semibold">
      <label htmlFor={id} className="flex items-center">
        <Languages className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">{t("languageLabel")}</span>
      </label>
      <select
        id={id}
        value={language}
        onChange={(event) => isLanguage(event.target.value) && choose(event.target.value)}
        className="rounded-md border border-primary-foreground/40 bg-primary px-2 py-1 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10"
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>
            {l.name}
          </option>
        ))}
      </select>
    </div>
  );
}
/** The site's name, its four tabs and, on the right, whatever the page counts (`children`). */
export function SiteHeader({
  active,
  onNavigate,
  children,
}: {
  active: SiteTab;
  /** called when a tab is clicked, so the page can close its pop-ups */
  onNavigate?: () => void;
  children?: ReactNode;
}) {
  const { t } = useI18n();
  const current = (name: SiteTab) => (active === name ? ("page" as const) : undefined);
  const look = (name: SiteTab) => cn(tab, active === name ? tabOn : tabOff);
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 bg-primary px-4 py-3 text-primary-foreground sm:px-6">
      <Link
        to="/"
        search={{}}
        onClick={onNavigate}
        aria-label={t("homeLabel")}
        className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <Logo />
        <div className="min-w-0">
          <p className="font-display text-xl font-extrabold leading-none">Fietswijs</p>
          <p className="truncate text-xs opacity-85">{t("siteTagline")}</p>
        </div>
      </Link>

      <nav
        aria-label={t("viewsLabel")}
        className="order-last flex w-full gap-1 overflow-x-auto rounded-lg bg-primary-foreground/15 p-1 sm:justify-center lg:order-none lg:w-auto"
      >
        <Link
          to="/"
          search={{}}
          onClick={onNavigate}
          aria-current={current("learn")}
          className={look("learn")}
        >
          {t("tabLearn")}
          <span className="hidden sm:inline">{t("tabLearnMore")}</span>
        </Link>
        <Link
          to="/"
          search={{ view: "explore" }}
          onClick={onNavigate}
          aria-current={current("explore")}
          className={look("explore")}
        >
          {t("tabExplore")}
          <span className="hidden sm:inline">{t("tabExploreMore")}</span>
        </Link>
        <Link
          to="/plan"
          search={{}}
          onClick={onNavigate}
          aria-current={current("plan")}
          className={look("plan")}
        >
          {t("tabPlan")}
        </Link>
        <Link
          to="/resources"
          onClick={onNavigate}
          aria-current={current("resources")}
          className={look("resources")}
        >
          {t("tabResources")}
        </Link>
      </nav>

      <div className="flex shrink-0 items-center gap-4">
        {children && (
          <p className="flex shrink-0 items-center gap-2 text-sm font-semibold">
            <PriorityDiamond className="h-5 w-5" />
            {children}
          </p>
        )}
        <LanguagePicker />
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  const note = t("translationNote");
  return (
    <footer className="border-t bg-card px-4 py-4 text-xs text-muted-foreground sm:px-6">
      <p className="max-w-4xl">
        <strong className="font-semibold text-foreground">{t("disclaimerTitle")}</strong>{" "}
        {t("disclaimer")}
      </p>
      {note && <p className="mt-2 max-w-4xl">{note}</p>}
    </footer>
  );
}

/** Explains the red lines drawn over the main maps. */
export function BikeSpaceKey() {
  const { t } = useI18n();
  return (
    <p className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="h-1 w-6 shrink-0 rounded-full bg-(--scene-bikepath)" />
      {t("bikeSpaceKey")}
    </p>
  );
}
