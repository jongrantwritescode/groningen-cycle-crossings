import type { Pt } from "./Pt";

/** Whether a circle of this radius at this point keeps clear of what is already drawn. */
export type ClearanceCheck = (p: Pt, radius: number) => boolean;
