import type { FlowLine } from "./FlowLine";
import type { Pt } from "./Pt";

/** A flow line kept as points, so that road users can be placed on it. */
export type Track = { pts: readonly Pt[]; kind: FlowLine["kind"] };
