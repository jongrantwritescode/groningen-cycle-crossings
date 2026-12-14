import type { Annotation } from "./types/Annotation";

/** annotation - Named values for the two annotation views of a drawing: road markings and order of priority. */
export const ANNOTATION = {
  markings: "markings",
  priority: "priority",
} as const satisfies Record<Annotation, Annotation>;
