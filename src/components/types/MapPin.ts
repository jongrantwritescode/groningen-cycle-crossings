import type { JunctionKind } from "@/lib/junctions";

export type MapPin = {
  id: string;
  lat: number;
  lng: number;
  title: string;
  tone: JunctionKind | "step";
  /** step = large pin with its step number, small = dot */
  size: "step" | "small";
  /** step number, shown on step pins */
  label?: string;
};
