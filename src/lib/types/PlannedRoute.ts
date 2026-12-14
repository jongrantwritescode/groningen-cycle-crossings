import type { LatLng } from "./LatLng";
import type { Stretch } from "./Stretch";

export type PlannedRoute = {
  metres: number;
  /** riding time at an easy 16 km/h */
  minutes: number;
  stretches: Stretch[];
  path: LatLng[];
};
