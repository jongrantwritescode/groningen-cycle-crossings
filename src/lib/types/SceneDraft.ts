import type { Crossing } from "./Crossing";
import type { FlowLine } from "./FlowLine";
import type { LabelCandidate } from "./LabelCandidate";
import type { PartId } from "./PartId";
import type { Pt } from "./Pt";
import type { Stroke } from "./Stroke";
import type { Track } from "./Track";

/** What buildScene collects while it draws the ways of a junction. */
export type SceneDraft = {
  /** pixels per metre */
  scale: number;
  /** metres from the junction centre to pixels on the drawing */
  px: (x: number, y: number) => Pt;
  strokes: Stroke[];
  flows: FlowLine[];
  tracks: Track[];
  crossings: Crossing[];
  /** the places where each part's letter could go */
  candidates: Map<PartId, Pt[]>;
  /** the best place for each street name */
  labelBest: Map<string, LabelCandidate>;
};
