import type { Pt } from "./Pt";

/** The longest stretch of a street that is fully on the drawing, where its name could go. */
export type LabelCandidate = { pts: Pt[]; len: number; half: number };
