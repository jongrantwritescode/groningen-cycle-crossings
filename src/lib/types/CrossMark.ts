import type { PartId } from "./PartId";

export type CrossMark = {
  part: PartId;
  type: "teeth" | "stop" | "zebra" | "box";
  x: number;
  y: number;
  angle: number;
  from: number;
  to: number;
};
