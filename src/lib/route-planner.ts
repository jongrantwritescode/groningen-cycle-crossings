import { metresBetween, type BikeSpace, type LatLng, type Network } from "./bike-network";
import type { JunctionSummary } from "./junctions";

/** A run of the route with the same kind of bike space and street name. */
export type Stretch = {
  space: BikeSpace;
  name: string;
  metres: number;
  /** metres from the start of the route to where this stretch begins */
  at: number;
  path: LatLng[];
};

export type PlannedRoute = {
  metres: number;
  /** riding time at an easy 16 km/h */
  minutes: number;
  stretches: Stretch[];
  path: LatLng[];
};

/** How much longer a metre feels without your own space: the planner prefers bike space. */
const effort: Record<BikeSpace, number> = {
  cyclepath: 1,
  fietsstraat: 1,
  bikelane: 1.15,
  road: 1.4,
};

/** The vertex of the network closest to a spot, or null when none lies within `maxMetres`. */
export function nearestVertex(net: Network, spot: LatLng, maxMetres = 400): number | null {
  let best: number | null = null;
  let bestDistance = maxMetres;
  net.at.forEach((p, i) => {
    if ((net.touching[i]?.length ?? 0) === 0) return;
    const d = metresBetween(p, spot);
    if (d <= bestDistance) {
      best = i;
      bestDistance = d;
    }
  });
  return best;
}

/** The easiest ride between two spots, or null when the network doesn't connect them. */
export function planRoute(net: Network, from: LatLng, to: LatLng): PlannedRoute | null {
  const start = nearestVertex(net, from);
  const goal = nearestVertex(net, to);
  if (start === null || goal === null) return null;

  const cost = new Float64Array(net.at.length).fill(Infinity);
  const via = new Int32Array(net.at.length).fill(-1);
  // binary heap of [cost, vertex]
  const heap: [number, number][] = [[0, start]];
  cost[start] = 0;
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (top === undefined || last === undefined) return undefined;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if ((heap[l]?.[0] ?? Infinity) < (heap[m]?.[0] ?? Infinity)) m = l;
        if ((heap[r]?.[0] ?? Infinity) < (heap[m]?.[0] ?? Infinity)) m = r;
        if (m === i) break;
        const a = heap[i];
        const b = heap[m];
        if (!a || !b) break;
        heap[i] = b;
        heap[m] = a;
        i = m;
      }
    }
    return top;
  };
  const push = (item: [number, number]) => {
    let i = heap.push(item) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      const a = heap[parent];
      if (!a || a[0] <= item[0]) break;
      heap[i] = a;
      heap[parent] = item;
      i = parent;
    }
  };

  for (let next = pop(); next; next = pop()) {
    const [c, v] = next;
    if (v === goal) break;
    if (c > (cost[v] ?? Infinity)) continue;
    for (const index of net.touching[v] ?? []) {
      const edge = net.edges[index];
      if (!edge || (edge.oneway && edge.from !== v)) continue;
      const other = edge.from === v ? edge.to : edge.from;
      const total = c + edge.metres * effort[edge.space];
      if (total < (cost[other] ?? Infinity)) {
        cost[other] = total;
        via[other] = index;
        push([total, other]);
      }
    }
  }
  if (start !== goal && via[goal] === -1) return null;

  // walk back from the goal, then lay the edges out start to goal
  const legs: { index: number; forward: boolean }[] = [];
  for (let v = goal; v !== start;) {
    const index = via[v] ?? -1;
    const edge = net.edges[index];
    if (!edge) return null;
    const forward = edge.to === v;
    legs.push({ index, forward });
    v = forward ? edge.from : edge.to;
  }
  legs.reverse();

  const stretches: Stretch[] = [];
  const path: LatLng[] = [];
  let metres = 0;
  for (const { index, forward } of legs) {
    const edge = net.edges[index];
    if (!edge) continue;
    const points = forward ? edge.path : [...edge.path].reverse();
    const last = stretches.at(-1);
    if (last && last.space === edge.space && last.name === edge.name) {
      last.metres += edge.metres;
      last.path.push(...points.slice(1));
    } else {
      stretches.push({
        space: edge.space,
        name: edge.name,
        metres: edge.metres,
        at: metres,
        path: [...points],
      });
    }
    path.push(...(path.length > 0 ? points.slice(1) : points));
    metres += edge.metres;
  }
  if (path.length === 0) {
    const only = net.at[start];
    if (only) path.push(only);
  }
  return { metres, minutes: Math.max(1, Math.round((metres / 16_000) * 60)), stretches, path };
}

export type JunctionOnRoute = { junction: JunctionSummary; at: number };

/** The junctions the route passes through, in riding order, with their distance from the start. */
export function junctionsAlong(
  path: readonly LatLng[],
  list: readonly JunctionSummary[],
  reach = 15,
): JunctionOnRoute[] {
  const lats = path.map((p) => p[0]);
  const lngs = path.map((p) => p[1]);
  const pad = 0.0005;
  const south = Math.min(...lats) - pad;
  const north = Math.max(...lats) + pad;
  const west = Math.min(...lngs) - pad * 2;
  const east = Math.max(...lngs) + pad * 2;
  const starts: number[] = [];
  let run = 0;
  path.forEach((p, i) => {
    const before = path[i - 1];
    if (before) run += metresBetween(before, p);
    starts.push(run);
  });

  const out: JunctionOnRoute[] = [];
  for (const junction of list) {
    if (junction.lat < south || junction.lat > north || junction.lng < west || junction.lng > east)
      continue;
    const spot: LatLng = [junction.lat, junction.lng];
    let best = reach;
    let at = -1;
    for (let i = 0; i < path.length; i++) {
      const a = path[i];
      const b = path[i + 1] ?? a;
      if (!a || !b) continue;
      // closest point of the segment a-b, in degrees (short segments: flat is close enough)
      const dLat = b[0] - a[0];
      const dLng = (b[1] - a[1]) * 0.6;
      const length = dLat * dLat + dLng * dLng;
      const t =
        length === 0
          ? 0
          : Math.min(
              1,
              Math.max(0, ((spot[0] - a[0]) * dLat + (spot[1] - a[1]) * 0.6 * dLng) / length),
            );
      const near: LatLng = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const d = metresBetween(near, spot);
      if (d <= best) {
        best = d;
        at = (starts[i] ?? 0) + metresBetween(a, near);
      }
    }
    if (at >= 0) out.push({ junction, at });
  }
  return out.sort((a, b) => a.at - b.at);
}
