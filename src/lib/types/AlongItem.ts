import type { JunctionSummary } from "./JunctionSummary";
import type { Stretch } from "./Stretch";

/** One row of the "along the route" list: a stretch of bike space or a junction, at its distance from the start. */
export type AlongItem =
  | { at: number; stretch: Stretch; junction: null }
  | { at: number; stretch: null; junction: JunctionSummary };
