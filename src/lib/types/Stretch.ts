import type { BikeSpace } from "./BikeSpace";
import type { LatLng } from "./LatLng";

/** A run of the route with the same kind of bike space and street name. */
export type Stretch = {
  space: BikeSpace;
  name: string;
  metres: number;
  /** metres from the start of the route to where this stretch begins */
  at: number;
  path: LatLng[];
};
