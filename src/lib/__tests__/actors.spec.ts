import { describe, expect, it } from "vitest";
import { buildScene, SIZE } from "@/lib/scene-model";

import type { JunctionData } from "@/lib/junctions";

// A two-way main road running north-south with a side street joining from the west.
const junction: JunctionData = {
  id: "t",
  name: "T",
  kind: "plain",
  r: 46,
  ways: [
    { k: "road", c: "main", w: 6.4, p: [0, -46, 0, 46] },
    { k: "road", c: "local", w: 5.2, p: [-46, 0, 0, 0] },
  ],
  marks: [],
};

describe("cartoon road users in a drawing", () => {
  const { actors } = buildScene(junction);

  it("shows exactly one 'you' bike, riding in from the bottom on the right-hand side", () => {
    const you = actors.filter((a) => a.kind === "you");
    expect(you).toHaveLength(1);
    expect(you[0]?.y).toBeGreaterThan(SIZE / 2);
    expect(you[0]?.x).toBeGreaterThan(SIZE / 2);
    expect(Math.round(you[0]?.rot ?? -1)).toBe(0); // pointing north, up the drawing
  });

  it("adds cars that keep clear of each other and of 'you'", () => {
    const cars = actors.filter((a) => a.kind === "car");
    expect(cars.length).toBeGreaterThan(0);
    for (const car of cars) {
      for (const other of actors) {
        if (other !== car) expect(Math.hypot(car.x - other.x, car.y - other.y)).toBeGreaterThan(40);
      }
    }
  });

  it("keeps a step's own priority numbers clear of them", () => {
    const { order, actors: placed } = buildScene(junction, [[[1.6, 20]], [[-20, 1]]]);
    expect(order.map((o) => o.n)).toEqual([1, 2]);
    for (const a of placed) {
      for (const o of order) expect(Math.hypot(a.x - o.x, a.y - o.y)).toBeGreaterThan(28);
    }
  });
});
