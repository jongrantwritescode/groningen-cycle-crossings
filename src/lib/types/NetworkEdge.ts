import type { BikeSpace } from "./BikeSpace";
import type { LatLng } from "./LatLng";

export type NetworkEdge = {
  from: number;
  to: number;
  space: BikeSpace;
  /** bikes may only ride from -> to */
  oneway: boolean;
  name: string;
  /** every point from `from` to `to`, both included */
  path: LatLng[];
  metres: number;
};
