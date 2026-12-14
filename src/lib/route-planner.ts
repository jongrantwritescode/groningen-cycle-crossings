import { metresBetween } from "./bike-network";

import type { BikeSpace, LatLng, Network } from "./bike-network";
import type { JunctionSummary } from "./junctions";
import type { Stretch } from "./types/Stretch";
import type { PlannedRoute } from "./types/PlannedRoute";
import type { JunctionOnRoute } from "./types/JunctionOnRoute";
import type { HeapItem } from "./types/HeapItem";
import type { RouteLeg } from "./types/RouteLeg";

export type { Stretch } from "./types/Stretch";
export type { PlannedRoute } from "./types/PlannedRoute";
export type { JunctionOnRoute } from "./types/JunctionOnRoute";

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

/** Riding speed for the time estimate: an easy 16 km/h. */
const RIDING_METRES_PER_HOUR = 16_000;
const MINUTES_PER_HOUR = 60;

/** Moves the last item of the heap up until its parent costs no more than it does. */
function heapPush(heap: HeapItem[], item: HeapItem): void {
  let i = heap.push(item) - 1;
  while (i > 0) {
    const parent = (i - 1) >> 1;
    const a = heap[parent];
    if (!a || a[0] <= item[0]) break;
    heap[i] = a;
    heap[parent] = item;
    i = parent;
  }
}

function costAt(heap: HeapItem[], i: number): number {
  return heap[i]?.[0] ?? Infinity;
}

/** Moves the root of the heap down until both of its children cost at least as much. */
function siftDown(heap: HeapItem[]): void {
  let i = 0;
  for (;;) {
    const l = 2 * i + 1;
    const r = l + 1;
    let m = i;
    if (costAt(heap, l) < costAt(heap, m)) m = l;
    if (costAt(heap, r) < costAt(heap, m)) m = r;
    if (m === i) break;
    const a = heap[i];
    const b = heap[m];
    if (!a || !b) break;
    heap[i] = b;
    heap[m] = a;
    i = m;
  }
}

/** Takes the cheapest item off the heap. */
function heapPop(heap: HeapItem[]): HeapItem | undefined {
  const top = heap[0];
  const last = heap.pop();
  if (top === undefined || last === undefined) return undefined;
  if (heap.length > 0) {
    heap[0] = last;
    siftDown(heap);
  }
  return top;
}

/** For each vertex, the edge that the easiest ride from `start` arrives by (-1 when none does). */
function arrivalEdges(net: Network, start: number, goal: number): Int32Array {
  const cost = new Float64Array(net.at.length).fill(Infinity);
  const via = new Int32Array(net.at.length).fill(-1);
  const heap: HeapItem[] = [[0, start]];
  cost[start] = 0;
  for (let next = heapPop(heap); next; next = heapPop(heap)) {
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
        heapPush(heap, [total, other]);
      }
    }
  }
  return via;
}

/** Walks back from the goal along the arrival edges, then lays the legs out start to goal. */
function legsTo(net: Network, via: Int32Array, start: number, goal: number): RouteLeg[] | null {
  const legs: RouteLeg[] = [];
  for (let v = goal; v !== start;) {
    const index = via[v] ?? -1;
    const edge = net.edges[index];
    if (!edge) return null;
    const forward = edge.to === v;
    legs.push({ index, forward });
    v = forward ? edge.from : edge.to;
  }
  return legs.reverse();
}

/** Joins the legs into stretches of the same bike space and street name, and one path. */
function layOut(
  net: Network,
  legs: RouteLeg[],
): { stretches: Stretch[]; path: LatLng[]; metres: number } {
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
  return { stretches, path, metres };
}

/** The easiest ride between two spots, or null when the network doesn't connect them. */
export function planRoute(net: Network, from: LatLng, to: LatLng): PlannedRoute | null {
  const start = nearestVertex(net, from);
  const goal = nearestVertex(net, to);
  if (start === null || goal === null) return null;

  const via = arrivalEdges(net, start, goal);
  if (start !== goal && via[goal] === -1) return null;
  const legs = legsTo(net, via, start, goal);
  if (!legs) return null;

  const { stretches, path, metres } = layOut(net, legs);
  if (path.length === 0) {
    const only = net.at[start];
    if (only) path.push(only);
  }
  const minutes = Math.max(1, Math.round((metres / RIDING_METRES_PER_HOUR) * MINUTES_PER_HOUR));
  return { metres, minutes, stretches, path };
}

/** A degree of longitude in Groningen is about 0.6 of a degree of latitude, in metres. */
const LNG_TO_LAT_SCALE = 0.6;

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
      const dLng = (b[1] - a[1]) * LNG_TO_LAT_SCALE;
      const length = dLat * dLat + dLng * dLng;
      const t =
        length === 0
          ? 0
          : Math.min(
              1,
              Math.max(
                0,
                ((spot[0] - a[0]) * dLat + (spot[1] - a[1]) * LNG_TO_LAT_SCALE * dLng) / length,
              ),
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
