import type { Pt } from "./Pt";

/** One straight piece of a zebra crossing, with half its width, in pixels. */
export type Crossing = { a: Pt; b: Pt; half: number };
