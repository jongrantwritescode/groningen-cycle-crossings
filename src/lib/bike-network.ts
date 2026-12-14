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

const spaceByCode: BikeSpace[] = ["road", "bikelane", "cyclepath", "fietsstraat"];
const METRES_PER_DEGREE_LAT = 110_540;
const METRES_PER_DEGREE_LNG = 111_320 * Math.cos((53.2194 * Math.PI) / 180);

/** Distance in metres between two spots in Groningen. */
export function metresBetween(a: LatLng, b: LatLng): number {
  return Math.hypot((a[0] - b[0]) * METRES_PER_DEGREE_LAT, (a[1] - b[1]) * METRES_PER_DEGREE_LNG);
}

function pairs(numbers: readonly number[], origin: readonly [number, number]): LatLng[] {
  const out: LatLng[] = [];
  for (let i = 0; i + 1 < numbers.length; i += 2) {
    out.push([origin[0] + (numbers[i] ?? 0) / 1e5, origin[1] + (numbers[i + 1] ?? 0) / 1e5]);
  }
  return out;
}

export function parseNetwork(raw: RawNetwork): Network {
  const at = pairs(raw.v, raw.o);
  const edges: NetworkEdge[] = [];
  const touching: number[][] = at.map(() => []);
  const e = raw.e;
  let i = 0;
  while (i + 5 < e.length) {
    const from = e[i] ?? 0;
    const to = e[i + 1] ?? 0;
    const bends = e[i + 5] ?? 0;
    const start = at[from];
    const end = at[to];
    if (start && end) {
      const path = [start, ...pairs(e.slice(i + 6, i + 6 + bends * 2), raw.o), end];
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
        space: spaceByCode[e[i + 2] ?? 0] ?? "road",
        oneway: e[i + 3] === 1,
        name: raw.n[e[i + 4] ?? 0] ?? "",
        path,
        metres,
      });
    }
    i += 6 + bends * 2;
  }
  return { at, edges, touching };
}

export async function fetchNetwork(): Promise<Network> {
  const response = await fetch("/bike-network.json");
  if (!response.ok) throw new Error(`The bike network could not be loaded (${response.status})`);
  return parseNetwork((await response.json()) as RawNetwork);
}

/** Every cycle path, bike lane and bicycle street in the city, as lines for the map. */
export async function fetchBikeLayer(): Promise<LatLng[][]> {
  const response = await fetch("/bike-layer.json");
  if (!response.ok) throw new Error(`The cycle paths could not be loaded (${response.status})`);
  const raw = (await response.json()) as RawLayer;
  return raw.l.map((line) => pairs(line, raw.o));
}
