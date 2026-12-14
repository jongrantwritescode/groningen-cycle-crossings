import { METRES_PER_DEGREE_LAT, METRES_PER_DEGREE_LNG } from "./geo";
import { BIKE_SPACE } from "./kinds";

import type { BikeSpace } from "./types/BikeSpace";
import type { LatLng } from "./types/LatLng";
import type { NetworkEdge } from "./types/NetworkEdge";
import type { Network } from "./types/Network";
import type { RawNetwork } from "./types/RawNetwork";
import type { RawLayer } from "./types/RawLayer";

export type { BikeSpace } from "./types/BikeSpace";
export type { LatLng } from "./types/LatLng";
export type { NetworkEdge } from "./types/NetworkEdge";
export type { Network } from "./types/Network";
export type { RawNetwork } from "./types/RawNetwork";
export type { RawLayer } from "./types/RawLayer";

/** bike-network - Reads the city's bike network and cycle-path layer from the generated JSON files. */

const spaceByCode: BikeSpace[] = [
  BIKE_SPACE.road,
  BIKE_SPACE.bikelane,
  BIKE_SPACE.cyclepath,
  BIKE_SPACE.fietsstraat,
];
/** The JSON files store positions as whole numbers of 1e-5 degrees. */
const UNITS_PER_DEGREE = 1e5;
/** An edge in `e` is six numbers, then two more for each bend in it. */
const EDGE_FIELD = { from: 0, to: 1, space: 2, oneway: 3, name: 4, bends: 5 };
const EDGE_FIELDS = 6;
const ONE_WAY = 1;

function isNumberArray(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((item) => typeof item === "number");
}

function isOrigin(value: unknown): value is [number, number] {
  return isNumberArray(value) && value.length === 2;
}

function isRawNetwork(data: unknown): data is RawNetwork {
  return (
    typeof data === "object" &&
    data !== null &&
    "o" in data &&
    isOrigin(data.o) &&
    "v" in data &&
    isNumberArray(data.v) &&
    "e" in data &&
    isNumberArray(data.e) &&
    "n" in data &&
    Array.isArray(data.n) &&
    data.n.every((name) => typeof name === "string")
  );
}

function isRawLayer(data: unknown): data is RawLayer {
  return (
    typeof data === "object" &&
    data !== null &&
    "o" in data &&
    isOrigin(data.o) &&
    "l" in data &&
    Array.isArray(data.l) &&
    data.l.every(isNumberArray)
  );
}

/** Distance in metres between two spots in Groningen. */
export function metresBetween(a: LatLng, b: LatLng): number {
  return Math.hypot((a[0] - b[0]) * METRES_PER_DEGREE_LAT, (a[1] - b[1]) * METRES_PER_DEGREE_LNG);
}

function pairs(numbers: readonly number[], origin: readonly [number, number]): LatLng[] {
  const out: LatLng[] = [];
  for (let i = 0; i + 1 < numbers.length; i += 2) {
    out.push([
      origin[0] + (numbers[i] ?? 0) / UNITS_PER_DEGREE,
      origin[1] + (numbers[i + 1] ?? 0) / UNITS_PER_DEGREE,
    ]);
  }
  return out;
}

export function parseNetwork(raw: RawNetwork): Network {
  const at = pairs(raw.v, raw.o);
  const edges: NetworkEdge[] = [];
  const touching: number[][] = at.map(() => []);
  const e = raw.e;
  let i = 0;
  while (i + EDGE_FIELD.bends < e.length) {
    const from = e[i + EDGE_FIELD.from] ?? 0;
    const to = e[i + EDGE_FIELD.to] ?? 0;
    const bends = e[i + EDGE_FIELD.bends] ?? 0;
    const start = at[from];
    const end = at[to];
    if (start && end) {
      const first = i + EDGE_FIELDS;
      const path = [start, ...pairs(e.slice(first, first + bends * 2), raw.o), end];
      let metres = 0;
      path.forEach((p, k) => {
        const before = path[k - 1];
        if (before) metres += metresBetween(before, p);
      });
      touching[from]?.push(edges.length);
      touching[to]?.push(edges.length);
      edges.push({
        from,
        to,
        space: spaceByCode[e[i + EDGE_FIELD.space] ?? 0] ?? BIKE_SPACE.road,
        oneway: e[i + EDGE_FIELD.oneway] === ONE_WAY,
        name: raw.n[e[i + EDGE_FIELD.name] ?? 0] ?? "",
        path,
        metres,
      });
    }
    i += EDGE_FIELDS + bends * 2;
  }
  return { at, edges, touching };
}

export async function fetchNetwork(): Promise<Network> {
  const response = await fetch("/bike-network.json");
  if (!response.ok) throw new Error(`The bike network could not be loaded (${response.status})`);
  const raw: unknown = await response.json();
  if (!isRawNetwork(raw)) throw new Error("The bike network file is not in the expected shape");
  return parseNetwork(raw);
}

/** Every cycle path, bike lane and bicycle street in the city, as lines for the map. */
export async function fetchBikeLayer(): Promise<LatLng[][]> {
  const response = await fetch("/bike-layer.json");
  if (!response.ok) throw new Error(`The cycle paths could not be loaded (${response.status})`);
  const raw: unknown = await response.json();
  if (!isRawLayer(raw)) throw new Error("The cycle paths file is not in the expected shape");
  return raw.l.map((line) => pairs(line, raw.o));
}
