import type { JunctionKind } from "./JunctionKind";

/** One row of public/junctions-minor.json: id, name, kind, latitude, longitude. */
export type MinorJunctionRow = [string, string, JunctionKind, number, number];
