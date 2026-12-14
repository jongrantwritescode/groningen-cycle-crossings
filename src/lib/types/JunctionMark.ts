export type JunctionMark =
  | { t: "signal"; x: number; y: number }
  /** "box" is a bike box: the waiting area for bikes ahead of the cars' stop line at lights */
  | {
      t: "teeth" | "stop" | "box";
      x: number;
      y: number;
      a: number;
      w: number;
      h: 0 | 1;
      on: "road" | "cycle";
    }
  | { t: "zebra"; x: number; y: number; a: number; w: number };
