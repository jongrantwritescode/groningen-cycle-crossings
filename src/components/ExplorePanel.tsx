import { Link } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { BikeSpaceKey } from "@/components/SiteChrome";
import { useI18n } from "@/hooks/use-i18n";
import { EXPLORE_VIEW, kindCount, kindOrder } from "@/lib/home-page";
import { junctions } from "@/lib/junctions";
import { cn } from "@/lib/utils";

import { row } from "./home-styles";
import { kindDot } from "./junction-kind-dot";

import type { JunctionKind } from "@/lib/junctions";
import type { ExplorePanelProps } from "./types/ExplorePanelProps";

/** ExplorePanel - The side panel of the full map: the filtering legend and the junction picker. */

// the step that teaches each kind of junction: the legend's information buttons open it
const kindExample: Record<JunctionKind, string> = {
  roundabout: "roundabout",
  signals: "allgreen",
  priority: "sharkteeth",
  plain: "equal",
};

export function ExplorePanel({ filter, onOpen }: ExplorePanelProps) {
  const { m, t } = useI18n();
  const kinds = m.kinds;
  return (
    <section className="flex min-w-0 flex-col gap-5">
      <div>
        <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
          {t("exploreTitle")}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">{t("exploreIntro")}</p>
      </div>

      <div>
        <h2 className="font-display text-lg font-extrabold">{t("dotsTitle")}</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {t("dotsHintBefore")}{" "}
          <Info className="inline h-3.5 w-3.5 align-text-bottom" aria-hidden="true" />{" "}
          {t("dotsHintAfter")}
        </p>
        <ul className="mt-3 flex flex-col gap-2">
          {kindOrder.map((kind) => {
            const on = filter === kind;
            return (
              <li key={kind} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <Link
                  to="/"
                  search={on ? { view: EXPLORE_VIEW } : { view: EXPLORE_VIEW, kind }}
                  activeOptions={{ exact: true, includeSearch: true }}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    row,
                    "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 text-left",
                    on && "border-primary bg-secondary text-secondary-foreground",
                    filter && !on && "opacity-60",
                  )}
                >
                  <span
                    className={cn("h-5 w-5 rounded-full border-2 border-card", kindDot[kind])}
                  />
                  <span className="truncate font-semibold leading-tight">{kinds[kind].label}</span>
                  <span className="text-xs tabular-nums opacity-75">{kindCount[kind]}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => onOpen(kindExample[kind])}
                  aria-label={t("exampleLabel", { kind: kinds[kind].label })}
                  title={t("seeWorkedExample")}
                  className={cn(row, "flex w-11 items-center justify-center hover:text-primary")}
                >
                  <Info className="h-5 w-5" />
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-3">
          <BikeSpaceKey />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 rounded-full bg-success" />
            {t("exploredKey")}
          </span>
          {filter && (
            <Link to="/" search={{ view: EXPLORE_VIEW }} className="font-semibold underline">
              {t("showAllKinds")}
            </Link>
          )}
        </div>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        {t("openByName")}
        <select
          value=""
          onChange={(event) => event.target.value && onOpen(event.target.value)}
          className="w-full rounded-lg border bg-card px-3 py-2 text-sm font-normal hover:border-primary"
        >
          <option value="">{t("chooseJunction")}</option>
          {kindOrder
            .filter((kind) => !filter || kind === filter)
            .map((kind) => (
              <optgroup key={kind} label={kinds[kind].label}>
                {junctions
                  .filter((j) => j.kind === kind)
                  .map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.name}
                    </option>
                  ))}
              </optgroup>
            ))}
        </select>
      </label>
    </section>
  );
}
