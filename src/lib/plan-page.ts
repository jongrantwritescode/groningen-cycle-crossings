import { BIKE_SPACE, JUNCTION_KIND } from "./kinds";
import { junctions, nearestJunction } from "./junctions";
import { parts } from "./rules";

import type { I18n } from "@/hooks/use-i18n";
import type { AlongItem } from "./types/AlongItem";
import type { BikeSpace } from "./types/BikeSpace";
import type { JunctionKind } from "./types/JunctionKind";
import type { JunctionOnRoute } from "./types/JunctionOnRoute";
import type { LatLng } from "./types/LatLng";
import type { Messages } from "./i18n";
import type { PlannedRoute } from "./types/PlannedRoute";
import type { RouteEnds } from "./types/RouteEnds";
import type { SpaceShare } from "./types/SpaceShare";
import type { SpaceText } from "./types/SpaceText";

/** plan-page - The planning page's search values, place names, distances and route summaries. */

/** The `entry` search value that shows the address fields in place of the junction pickers. */
export const ADDRESS_ENTRY = "address";

/** A spot on the map, written "lat,lng" with up to six decimals. */
export const spotPattern = /^\d{1,2}\.\d{1,6},\d{1,3}\.\d{1,6}$/;

/** A spot that lies this close to a junction is named after it. */
const NEAR_JUNCTION_METRES = 250;

/** Distances shorter than this are written in metres, longer ones in kilometres. */
const METRES_PER_KM = 1000;

/** Distances in metres are rounded to this many metres, and never shown smaller. */
const METRES_STEP = 10;

/** Stretches shorter than this are too small to list along the route. */
export const SHORT_STRETCH_METRES = 30;

const PERCENT = 100;

/** The order in which the kinds of bike space are listed, own space first. */
export const spaceOrder: BikeSpace[] = [
  BIKE_SPACE.cyclepath,
  BIKE_SPACE.bikelane,
  BIKE_SPACE.fietsstraat,
  BIKE_SPACE.road,
];

/** The kinds of junction that the route-dots legend lists. */
export const routeDotKinds: JunctionKind[] = [
  JUNCTION_KIND.signals,
  JUNCTION_KIND.roundabout,
  JUNCTION_KIND.priority,
  JUNCTION_KIND.plain,
];

/** The value when it is a junction id or "lat,lng", else undefined. */
export function spotOrNothing(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  return spotPattern.test(value) || junctions.some((j) => j.id === value) ? value : undefined;
}

/** The search values for these two ends, leaving out an end that isn't set. */
export function ends(from: string | undefined, to: string | undefined): RouteEnds {
  return { ...(from ? { from } : {}), ...(to ? { to } : {}) };
}

/** Where an end of the ride lies, or null when it isn't set or can't be read. */
export function position(value: string | undefined): LatLng | null {
  if (!value) return null;
  const junction = junctions.find((j) => j.id === value);
  if (junction) return [junction.lat, junction.lng];
  const [lat, lng] = value.split(",").map(Number);
  return lat !== undefined && lng !== undefined && Number.isFinite(lat) && Number.isFinite(lng)
    ? [lat, lng]
    : null;
}

/** The name of an end of the ride: its junction, the junction it lies near, or "a spot on the map". */
export function nameOfIn(value: string | undefined, t: I18n["t"]): string {
  const junction = junctions.find((j) => j.id === value);
  if (junction) return junction.name;
  const spot = position(value);
  if (!spot) return "";
  const near = nearestJunction(junctions, spot[0], spot[1], NEAR_JUNCTION_METRES);
  return near ? t("nearJunction", { name: near.name }) : t("spotOnMap");
}

/** A distance written for reading: whole tens of metres, or kilometres to one decimal. */
export function distanceIn(metres: number, num: I18n["num"]): string {
  return metres < METRES_PER_KM
    ? `${num(Math.max(METRES_STEP, Math.round(metres / METRES_STEP) * METRES_STEP))} m`
    : `${num(metres / METRES_PER_KM, 1)} km`;
}

/** What each kind of stretch is called, and the rule that goes with it (from src/lib/rules.ts). */
export function spacesIn(m: Messages): Record<BikeSpace, SpaceText> {
  return {
    cyclepath: { ...parts.cyclepath, ...m.parts.cyclepath },
    bikelane: { ...parts.bikelane, ...m.parts.bikelane },
    fietsstraat: { ...parts.fietsstraat, ...m.parts.fietsstraat },
    road: { ...parts.street, ...m.parts.street, label: m.ui.sharedWithCars },
  };
}

/** Whether a stretch of this kind is shared with cars rather than the bike's own space. */
export function sharedWithCars(space: BikeSpace): boolean {
  return space === BIKE_SPACE.road;
}

/** The metres of the route on each kind of bike space, in `spaceOrder`, leaving out kinds it doesn't use. */
export function perSpaceOf(route: PlannedRoute | null): SpaceShare[] {
  return spaceOrder
    .map((space) => ({
      space,
      metres: (route?.stretches ?? [])
        .filter((s) => s.space === space)
        .reduce((sum, s) => sum + s.metres, 0),
    }))
    .filter((share) => share.metres > 0);
}

/** The percentage of the route that runs on the bike's own space. */
export function ownSharePercent(route: PlannedRoute | null, perSpace: SpaceShare[]): number {
  if (!route || route.metres <= 0) return 0;
  const own = perSpace
    .filter((share) => !sharedWithCars(share.space))
    .reduce((sum, share) => sum + share.metres, 0);
  return Math.round((own / route.metres) * PERCENT);
}

/** The junctions that the route passes which have rules to show: every kind but a plain crossing. */
export function markedJunctions(passed: JunctionOnRoute[]): JunctionOnRoute[] {
  return passed.filter((p) => p.junction.kind !== JUNCTION_KIND.plain);
}

/** The stretches long enough to list and the marked junctions, in riding order. */
export function alongOf(route: PlannedRoute | null, marked: JunctionOnRoute[]): AlongItem[] {
  if (!route) return [];
  const items: AlongItem[] = [
    ...route.stretches
      .filter((s) => s.metres >= SHORT_STRETCH_METRES)
      .map((stretch) => ({ at: stretch.at, stretch, junction: null })),
    ...marked.map((p) => ({ at: p.at, stretch: null, junction: p.junction })),
  ];
  return items.sort((a, b) => a.at - b.at);
}

/** Decimals kept for a spot clicked on the map: five decimals of a degree is about a metre. */
const SPOT_DECIMALS = 5;

/** A clicked spot written as the planning page's address holds it: "lat,lng". */
export function spotText(lat: number, lng: number): string {
  return `${lat.toFixed(SPOT_DECIMALS)},${lng.toFixed(SPOT_DECIMALS)}`;
}

/** The name that a route is saved under when the visitor gives none: "start → end", once both are set. */
export function suggestedName(
  from: string | undefined,
  to: string | undefined,
  nameOf: (value: string | undefined) => string,
): string {
  return from && to ? `${nameOf(from)} → ${nameOf(to)}` : "";
}
