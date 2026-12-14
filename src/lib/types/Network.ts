import type { LatLng } from "./LatLng";
import type { NetworkEdge } from "./NetworkEdge";

export type Network = {
  /** position of each vertex */
  at: LatLng[];
  edges: NetworkEdge[];
  /** per vertex: the edges that touch it */
  touching: number[][];
};
