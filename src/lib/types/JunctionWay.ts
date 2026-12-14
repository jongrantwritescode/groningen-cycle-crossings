import type { WayKind } from "./WayKind";

/** A stretch of road or path, in metres around the junction centre (x east, y south). */
export type JunctionWay = {
  k: WayKind;
  c: "main" | "local";
  n?: string;
  /** one-way, in the direction the points run */
  o?: 1;
  /** width in metres */
  w: number;
  /** bike lane on the left / right, seen in the direction the points run */
  bl?: 1;
  br?: 1;
  /** bicycle street */
  fs?: 1;
  /** one-way for cars, bikes may ride against it */
  ct?: 1;
  /** part of a roundabout */
  rb?: 1;
  /** x0, y0, x1, y1, ... */
  p: number[];
};
