import { beforeEach, describe, expect, it } from "vitest";

import { parseNetwork } from "@/lib/bike-network";
import { junctionsAlong, planRoute } from "@/lib/route-planner";
import { loadRoutes, storeRoutes, withRoute } from "@/lib/saved-routes";

import type { RawNetwork } from "@/lib/bike-network";
import type { JunctionSummary } from "@/lib/junctions";
import type { SavedRoute } from "@/lib/saved-routes";

// Whole numbers are 1e-5 degrees: 100 north is about 110 m, 100 east about 67 m.
// A (0,0) and B (0,600) are joined by a straight road (0 -> 1), and by a cycle path that
// detours a little to the north through vertex 2. A one-way street runs 3 -> 0.
const raw: RawNetwork = {
  o: [53.2, 6.5],
  v: [0, 0, 0, 600, 60, 300, -300, 0],
  n: ["", "Hoofdweg", "Fietspad", "Eenrichtingstraat"],
  e: [...[0, 1, 0, 0, 1, 0], ...[0, 2, 2, 0, 2, 0], ...[2, 1, 2, 0, 2, 0], ...[3, 0, 0, 1, 3, 0]],
};
const net = parseNetwork(raw);
const A: [number, number] = [53.2, 6.5];
const B: [number, number] = [53.2, 6.506];
const C: [number, number] = [53.197, 6.5];

describe("planning a route", () => {
  it("prefers a cycle path over a slightly shorter road shared with cars", () => {
    const route = planRoute(net, A, B);
    expect(route?.stretches.map((s) => [s.space, s.name])).toEqual([["cyclepath", "Fietspad"]]);
    expect(route?.metres).toBeGreaterThan(400);
    expect(route?.metres).toBeLessThan(440);
  });

  it("never rides against a one-way street", () => {
    expect(planRoute(net, C, A)?.stretches[0]?.name).toBe("Eenrichtingstraat");
    expect(planRoute(net, A, C)).toBeNull();
  });

  it("lists the stretches in riding order with where each begins", () => {
    const route = planRoute(net, C, B);
    expect(route?.stretches.map((s) => s.space)).toEqual(["road", "cyclepath"]);
    expect(route?.stretches[1]?.at).toBeCloseTo(route?.stretches[0]?.metres ?? -1, 5);
  });

  it("finds the junctions on the route in riding order, and skips those beside it", () => {
    const at = (id: string, lat: number, lng: number): JunctionSummary => ({
      id,
      name: id,
      kind: "signals",
      lat,
      lng,
    });
    const route = planRoute(net, A, B);
    const found = junctionsAlong(route?.path ?? [], [
      at("end", 53.2, 6.506),
      at("middle", 53.2006, 6.503),
      at("off", 53.2, 6.503), // on the road the route doesn't take, 66 m from the path
    ]);
    expect(found.map((f) => f.junction.id)).toEqual(["middle", "end"]);
  });
});

describe("saving a route", () => {
  const route: SavedRoute = {
    id: "1",
    name: "To class",
    from: "53.20000,6.50000",
    to: "53.20000,6.50600",
    metres: 420,
    savedAt: 1,
  };
  beforeEach(() => window.localStorage.clear());

  it("keeps a saved route in the browser's storage", () => {
    expect(storeRoutes(withRoute(loadRoutes(), route))).toBe(true);
    expect(loadRoutes()).toEqual([route]);
  });

  it("replaces a route between the same two spots instead of listing it twice", () => {
    const again = { ...route, id: "2", name: "Renamed" };
    expect(withRoute([route], again)).toEqual([again]);
  });

  it("ignores stored data it doesn't understand", () => {
    window.localStorage.setItem("fietswijs.routes.v1", '[{"name":5},"x"]');
    expect(loadRoutes()).toEqual([]);
    window.localStorage.setItem("fietswijs.routes.v1", "not json");
    expect(loadRoutes()).toEqual([]);
  });
});
