import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PriorityDiamond } from "@/components/PriorityDiamond";
import { cn } from "@/lib/utils";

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

export type SiteTab = "learn" | "explore" | "plan" | "resources";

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
  const current = (name: SiteTab) => (active === name ? ("page" as const) : undefined);
  const look = (name: SiteTab) => cn(tab, active === name ? tabOn : tabOff);
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 bg-primary px-4 py-3 text-primary-foreground sm:px-6">
      <Link
        to="/"
        search={{}}
        onClick={onNavigate}
        aria-label="Fietswijs home"
        className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <Logo />
        <div className="min-w-0">
          <p className="font-display text-xl font-extrabold leading-none">Fietswijs</p>
          <p className="truncate text-xs opacity-85">Bike-wise in Groningen</p>
        </div>
      </Link>

      <nav
        aria-label="Views"
        className="order-last flex w-full gap-1 overflow-x-auto rounded-lg bg-primary-foreground/15 p-1 sm:justify-center lg:order-none lg:w-auto"
      >
        <Link
          to="/"
          search={{}}
          onClick={onNavigate}
          aria-current={current("learn")}
          className={look("learn")}
        >
          Learn<span className="hidden sm:inline"> the basics</span>
        </Link>
        <Link
          to="/"
          search={{ view: "explore" }}
          onClick={onNavigate}
          aria-current={current("explore")}
          className={look("explore")}
        >
          Explore<span className="hidden sm:inline"> the full map</span>
        </Link>
        <Link
          to="/plan"
          search={{}}
          onClick={onNavigate}
          aria-current={current("plan")}
          className={look("plan")}
        >
          Planning
        </Link>
        <Link
          to="/resources"
          onClick={onNavigate}
          aria-current={current("resources")}
          className={look("resources")}
        >
          Resources
        </Link>
      </nav>

      {children && (
        <p className="flex shrink-0 items-center gap-2 text-sm font-semibold">
          <PriorityDiamond className="h-5 w-5" />
          {children}
        </p>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t bg-card px-4 py-4 text-xs text-muted-foreground sm:px-6">
      <p className="max-w-4xl">
        <strong className="font-semibold text-foreground">Disclaimer.</strong> Fietswijs is a
        learning aid, not an official source and not legal advice. The drawings are made from
        volunteer-mapped street data and can be incomplete or out of date; the cars and the "You"
        bike are examples, not live traffic. On the street, always follow the actual signs, lights
        and road markings and the Dutch traffic rules, and ride at your own risk.
      </p>
    </footer>
  );
}

/** Explains the red lines drawn over the main maps. */
export function BikeSpaceKey() {
  return (
    <p className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="h-1 w-6 shrink-0 rounded-full bg-(--scene-bikepath)" />
      Red lines = cycle paths, bike lanes and bicycle streets
    </p>
  );
}
