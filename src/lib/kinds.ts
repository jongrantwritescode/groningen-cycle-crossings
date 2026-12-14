import type { Actor } from "./types/Actor";
import type { BikeSpace } from "./types/BikeSpace";
import type { JunctionKind } from "./types/JunctionKind";
import type { JunctionMark } from "./types/JunctionMark";
import type { JunctionWay } from "./types/JunctionWay";
import type { PartId } from "./types/PartId";
import type { WayKind } from "./types/WayKind";

/**
 * kinds - Named values for the kinds and states that code compares by string: kinds of street,
 * marking, junction, bike space and road user, and the loading state of a map.
 */

export const WAY_KIND = {
  road: "road",
  bus: "bus",
  cycle: "cycle",
  foot: "foot",
  zebra: "zebra",
} as const satisfies Record<WayKind, WayKind>;

/** Whether a street is a main road or a local street. */
export const WAY_CLASS = {
  main: "main",
  local: "local",
} as const satisfies Record<JunctionWay["c"], JunctionWay["c"]>;

export const MARK_TYPE = {
  signal: "signal",
  teeth: "teeth",
  stop: "stop",
  box: "box",
  zebra: "zebra",
} as const satisfies Record<JunctionMark["t"], JunctionMark["t"]>;

export const JUNCTION_KIND = {
  roundabout: "roundabout",
  signals: "signals",
  priority: "priority",
  plain: "plain",
} as const satisfies Record<JunctionKind, JunctionKind>;

export const BIKE_SPACE = {
  road: "road",
  bikelane: "bikelane",
  cyclepath: "cyclepath",
  fietsstraat: "fietsstraat",
} as const satisfies Record<BikeSpace, BikeSpace>;

export const ACTOR_KIND = {
  you: "you",
  car: "car",
} as const satisfies Record<Actor["kind"], Actor["kind"]>;

/** The parts of a drawing that code singles out; the full list is `partOrder` in rules.ts. */
export const PART = {
  signals: "signals",
  teeth: "teeth",
  stop: "stop",
  bikebox: "bikebox",
} as const satisfies Partial<Record<PartId, PartId>>;

/** How far a Google map or street view has got with loading. */
export const LOAD_STATUS = {
  loading: "loading",
  ready: "ready",
  none: "none",
  failed: "failed",
} as const;
