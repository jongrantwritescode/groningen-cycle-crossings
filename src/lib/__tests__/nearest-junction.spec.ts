import { describe, expect, it } from "vitest";

import { nearestJunction } from "@/lib/junctions";

import type { JunctionSummary } from "@/lib/junctions";

const at = (id: string, lat: number, lng: number): JunctionSummary => ({
  id,
  name: id,
  kind: "plain",
  lat,
  lng,
});
// 0.001 degrees of latitude is about 111 m
const list = [at("near", 53.2201, 6.56), at("far", 53.223, 6.56)];

describe("clicking the map", () => {
  it("opens the closest junction to the clicked spot", () => {
    expect(nearestJunction(list, 53.2203, 6.56, 60)?.id).toBe("near");
    expect(nearestJunction(list, 53.2228, 6.56, 60)?.id).toBe("far");
  });

  it("finds nothing when no drawing is close enough, so the page can say coming soon", () => {
    expect(nearestJunction(list, 53.2215, 6.56, 60)).toBeNull();
    expect(nearestJunction([], 53.22, 6.56, 60)).toBeNull();
  });
});
