import type { Actor } from "./Actor";
import type { Badge } from "./Badge";
import type { CrossMark } from "./CrossMark";
import type { FlowLine } from "./FlowLine";
import type { Label } from "./Label";
import type { OrderMark } from "./OrderMark";
import type { Pt } from "./Pt";
import type { Stroke } from "./Stroke";

export type SceneModel = {
  scale: number;
  order: OrderMark[];
  actors: Actor[];
  strokes: Stroke[];
  marks: CrossMark[];
  signals: Pt[];
  flows: FlowLine[];
  labels: Label[];
  badges: Badge[];
};
