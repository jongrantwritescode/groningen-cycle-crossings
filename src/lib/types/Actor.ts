/** A cartoon road user sitting on a flow line: the visitor's own bike ("you") or a car. */
export type Actor = { kind: "you" | "car"; x: number; y: number; rot: number; size: number };
