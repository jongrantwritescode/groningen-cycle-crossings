import { nameOfIn, sharedWithCars } from "@/lib/plan-page";
import { planningJunctionPins } from "@/lib/planning-pins";

import type { MapLine } from "./types/MapLine";
import type { MapPin } from "./types/MapPin";
import type { LatLng } from "@/lib/bike-network";
import type { I18n } from "@/hooks/use-i18n";
import type { JunctionOnRoute, PlannedRoute } from "@/lib/route-planner";

/** plan-map - The pins and lines that the planning page draws on its map. */

/** The ids of the start and end pins, which open no pop-up. */
export const END_PIN_IDS = { start: "a", finish: "b" } as const;

/** The pin for one end of the ride, labelled A or B. */
function endPin(id: string, label: string, spot: LatLng, title: string): MapPin {
  return { id, lat: spot[0], lng: spot[1], title, tone: "step", size: "step", label };
}

/** The A and B pins of the ride's ends that are set, then a dot for each junction that the route passes. */
export function routePins(
  { m, t }: Pick<I18n, "m" | "t">,
  ride: { from?: string; to?: string; start: LatLng | null; finish: LatLng | null },
  passed: JunctionOnRoute[],
): MapPin[] {
  const out: MapPin[] = [];
  if (ride.start)
    out.push(
      endPin(END_PIN_IDS.start, "A", ride.start, t("startPin", { name: nameOfIn(ride.from, t) })),
    );
  if (ride.finish)
    out.push(
      endPin(END_PIN_IDS.finish, "B", ride.finish, t("endPin", { name: nameOfIn(ride.to, t) })),
    );
  out.push(...planningJunctionPins(passed, m));
  return out;
}

/** The citywide bike layer, then the route: an outline, and its stretches on shared and own space. */
export function routeLines(
  bikeLayer: LatLng[][] | undefined,
  route: PlannedRoute | null,
): MapLine[] {
  const out: MapLine[] = [];
  if (bikeLayer)
    out.push({ id: "bike-space", tone: "bike", weight: 2, opacity: 0.5, paths: bikeLayer });
  if (!route) return out;
  out.push({ id: "edge", tone: "outline", weight: 10, paths: [route.path] });
  const shared = route.stretches.filter((s) => sharedWithCars(s.space)).map((s) => s.path);
  const own = route.stretches.filter((s) => !sharedWithCars(s.space)).map((s) => s.path);
  if (shared.length > 0) out.push({ id: "shared", tone: "road", weight: 6, paths: shared });
  if (own.length > 0) out.push({ id: "own", tone: "bike", weight: 6, paths: own });
  return out;
}

/** The map's framing key: it re-frames when the ride's ends change. */
export function mapFrame(from: string | undefined, to: string | undefined): string {
  return from && to ? `${from}|${to}` : "plan";
}
