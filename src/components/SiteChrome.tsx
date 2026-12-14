import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const tab =
  "rounded-full px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors sm:px-4";
const tabOn = "bg-primary text-primary-foreground";
const tabOff = "text-foreground hover:bg-muted";

function Logo() {
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect width={64} height={64} rx={16} className="fill-primary" />
      <path
        d="M8 22h14l-7 20zM25 22h14l-7 20zM42 22h14l-7 20z"
        className="fill-primary-foreground"
      />
    </svg>
  );
}

export type SiteTab = "learn" | "explore" | "plan";

/** The site's name, its three tabs and, on the right, whatever the page counts (`children`). */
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
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b-2 border-foreground px-4 py-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Logo />
        <div className="min-w-0">
          <p className="font-display text-xl font-extrabold leading-none">Fietswijs</p>
          <p className="truncate text-xs text-muted-foreground">Bike-wise in Groningen</p>
        </div>
      </div>

      <nav
        aria-label="Views"
        className="order-last flex w-full gap-1 overflow-x-auto rounded-full border-2 border-foreground bg-card p-1 sm:justify-center md:order-none md:w-auto"
      >
        <Link
          to="/"
          search={{}}
          onClick={onNavigate}
          aria-current={current("learn")}
          className={look("learn")}
        >
          Learn the basics
        </Link>
        <Link
          to="/"
          search={{ view: "explore" }}
          onClick={onNavigate}
          aria-current={current("explore")}
          className={look("explore")}
        >
          Explore the full map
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
      </nav>

      <p className="shrink-0 rounded-full border-2 border-foreground bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
        {children}
      </p>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-foreground bg-card px-4 py-4 text-xs text-muted-foreground sm:px-6">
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
