import type { PartId } from "./PartId";

export type Stroke = {
  part: PartId;
  d: string;
  width: number;
  color: string;
  dash?: string;
  /** decoration such as a centre line: not a hover target */
  inert?: boolean;
  cap?: "butt";
};
