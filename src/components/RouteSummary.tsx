import { useI18n } from "@/hooks/use-i18n";
import { distanceIn, ownSharePercent, sharedWithCars } from "@/lib/plan-page";
import { JUNCTION_KIND } from "@/lib/kinds";
import { showDutch } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { kindDot } from "./junction-kind-dot";
import { ownSpace, sharedSpace } from "./plan-styles";

import type { JunctionKind } from "@/lib/junctions";
import type { Messages } from "@/lib/i18n";
import type { RouteSummaryProps } from "./types/RouteSummaryProps";

/** RouteSummary - The planned route at a glance: length, time, share of own space, and what it passes. */

const chips = [
  { kind: JUNCTION_KIND.signals, label: "chipSignals" },
  { kind: JUNCTION_KIND.roundabout, label: "chipRoundabout" },
  { kind: JUNCTION_KIND.priority, label: "chipPriority" },
] as const satisfies readonly { kind: JunctionKind; label: keyof Messages["ui"] }[];

export function RouteSummary({ route, perSpace, spaces, marked }: RouteSummaryProps) {
  const { t, num, language } = useI18n();
  const distance = (metres: number) => distanceIn(metres, num);
  const count = (kind: JunctionKind) => marked.filter((p) => p.junction.kind === kind).length;
  const boxes = marked.filter((p) => p.junction.f?.includes("box")).length;
  const ownShare = ownSharePercent(route, perSpace);
  return (
    <section aria-labelledby="route-summary" className="rounded-lg border bg-card p-4">
      <h2 id="route-summary" className="font-display text-lg font-extrabold">
        {t("yourRoute")}
      </h2>
      <p className="mt-1 text-sm" data-testid="route-summary">
        <span className="font-semibold">{distance(route.metres)}</span> ·{" "}
        {t("routeSummary", { minutes: num(route.minutes), share: num(ownShare) })}
      </p>
      <div
        className="mt-3 flex h-3 overflow-hidden rounded-full border border-foreground"
        aria-hidden="true"
      >
        {perSpace.map((row) => (
          <span
            key={row.space}
            style={{ flexGrow: row.metres }}
            className={sharedWithCars(row.space) ? sharedSpace : ownSpace}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-col gap-1 text-sm">
        {perSpace.map((row) => (
          <li
            key={row.space}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2"
          >
            <span
              className={cn(
                "h-2.5 w-5 rounded-sm",
                sharedWithCars(row.space) ? sharedSpace : ownSpace,
              )}
            />
            <span className="truncate">
              {spaces[row.space].label}{" "}
              {showDutch(language, spaces[row.space].label, spaces[row.space].dutch) && (
                <span className="text-xs italic text-muted-foreground" lang="nl">
                  {spaces[row.space].dutch}
                </span>
              )}
            </span>
            <span className="tabular-nums">{distance(row.metres)}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
        {chips
          .filter((chip) => count(chip.kind) > 0)
          .map((chip) => (
            <li key={chip.kind} className="flex items-center gap-1.5 rounded-md border px-2.5 py-1">
              <span className={cn("h-2.5 w-2.5 rounded-full", kindDot[chip.kind])} />
              {count(chip.kind)} × {t(chip.label)}
            </li>
          ))}
        {boxes > 0 && (
          <li className="rounded-md border px-2.5 py-1">
            {boxes} × {t("chipWithBox")}
          </li>
        )}
      </ul>
    </section>
  );
}
