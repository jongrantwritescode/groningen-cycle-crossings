import type { JunctionKind } from "./JunctionKind";
import type { JunctionMark } from "./JunctionMark";
import type { JunctionWay } from "./JunctionWay";

/** The real layout of one junction: public/junctions/<id>.json */
export type JunctionData = {
  id: string;
  name: string;
  kind: JunctionKind;
  /** half the side of the drawn square, in metres */
  r: number;
  ways: JunctionWay[];
  marks: JunctionMark[];
};
