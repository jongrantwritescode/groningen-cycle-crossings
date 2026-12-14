import { Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";

import { useI18n } from "@/hooks/use-i18n";
import { distanceIn, ends } from "@/lib/plan-page";
import { cn } from "@/lib/utils";

import type { SavedRoutesListProps } from "./types/SavedRoutesListProps";

/** SavedRoutesList - The routes saved in this browser, each a link back to its plan and a delete button. */
export function SavedRoutesList({ saved, from, to, onDelete }: SavedRoutesListProps) {
  const { t, num } = useI18n();
  return (
    <section aria-labelledby="saved-routes">
      <h2 id="saved-routes" className="font-display text-lg font-extrabold">
        {t("savedRoutes")}
      </h2>
      {saved.length === 0 ? (
        <p className="mt-1 text-sm text-muted-foreground">{t("nothingSaved")}</p>
      ) : (
        <ul className="mt-2 flex flex-col gap-2">
          {saved.map((row) => (
            <li key={row.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <Link
                to="/plan"
                search={ends(row.from, row.to)}
                className={cn(
                  "min-w-0 rounded-lg border bg-card px-3 py-2 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-pop",
                  row.from === from && row.to === to ? "border-primary" : "border-border",
                )}
              >
                <span className="block truncate font-semibold leading-tight">{row.name}</span>
                <span className="block text-xs text-muted-foreground">
                  {distanceIn(row.metres, num)}
                </span>
              </Link>
              <button
                type="button"
                aria-label={t("deleteRoute", { name: row.name })}
                onClick={() => onDelete(row.id)}
                className="flex w-11 items-center justify-center rounded-lg border bg-card transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-pop"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
