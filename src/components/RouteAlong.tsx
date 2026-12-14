import { useI18n } from "@/hooks/use-i18n";
import { distanceIn, SHORT_STRETCH_METRES, sharedWithCars } from "@/lib/plan-page";
import { cn } from "@/lib/utils";

import { kindDot } from "./junction-kind-dot";
import { ownSpace, sharedSpace } from "./plan-styles";

import type { RouteAlongProps } from "./types/RouteAlongProps";

/** RouteAlong - What the ride meets in order: each stretch of bike space and each marked junction. */
export function RouteAlong({ along, spaces, plainCount, onOpen }: RouteAlongProps) {
  const { m, t, num } = useI18n();
  const distance = (metres: number) => distanceIn(metres, num);
  return (
    <section aria-labelledby="route-along">
      <h2 id="route-along" className="font-display text-lg font-extrabold">
        {t("alongRoute")}
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">{t("alongHint")}</p>
      <ul className="mt-3 flex flex-col gap-2" data-testid="route-along">
        {along.map((item) =>
          item.junction ? (
            <li key={`j-${item.junction.id}`}>
              <button
                type="button"
                onClick={() => onOpen(item.junction.id)}
                className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border bg-card px-3 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-pop"
              >
                <span
                  className={cn(
                    "h-4 w-4 rounded-full border-2 border-card",
                    kindDot[item.junction.kind],
                  )}
                />
                <span className="min-w-0">
                  <span className="block truncate font-semibold leading-tight">
                    {m.kinds[item.junction.kind].label}
                    {item.junction.f?.includes("box") ? ` · ${t("bikeBox")}` : ""}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {item.junction.name}
                  </span>
                </span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {distance(item.at)}
                </span>
              </button>
            </li>
          ) : (
            <li
              key={`s-${Math.round(item.at)}`}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-1 text-sm"
            >
              <span
                className={cn(
                  "h-6 w-1.5 rounded-full",
                  sharedWithCars(item.stretch.space) ? sharedSpace : ownSpace,
                )}
              />
              <span className="min-w-0 truncate">
                <span className="font-medium">{spaces[item.stretch.space].label}</span>
                {item.stretch.name && (
                  <span className="text-muted-foreground"> · {item.stretch.name}</span>
                )}
              </span>
              <span className="text-xs tabular-nums text-muted-foreground">
                {distance(item.stretch.metres)}
              </span>
            </li>
          ),
        )}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">
        {plainCount === 1 && t("smallerOne")}
        {plainCount > 1 && t("smallerMany", { count: num(plainCount) })}
        {t("shortLeftOut", { length: `${num(SHORT_STRETCH_METRES)} m` })}
      </p>
    </section>
  );
}
