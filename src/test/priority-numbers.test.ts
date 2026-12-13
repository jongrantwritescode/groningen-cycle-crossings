import { describe, expect, it } from "vitest";

import type { JunctionData, JunctionKind } from "@/lib/junctions";
import { buildScene } from "@/lib/scene-model";

// A side street running east into a main road, with shark teeth across it 10 m before the centre.
const junction = (kind: JunctionKind): JunctionData => ({
  id: "t",
  name: "T",
  kind,
  r: 46,
  ways: [
    { k: "road", c: "main", w: 6.4, p: [0, -46, 0, 46] },
    { k: "road", c: "local", w: 5.2, p: [-46, 0, 0, 0] },
  ],
  marks: [{ t: "teeth", x: -10, y: 0, a: 0, w: 5.2, h: 0, on: "road" }],
});

describe("priority numbers in a real drawing", () => {
  it("puts 2 behind the shark teeth and 1 on the road they give way to", () => {
    const { order, marks } = buildScene(junction("priority"));
    const teeth = marks[0];
    const first = order.find((o) => o.n === 1);
    const second = order.find((o) => o.n === 2);
    expect(order).toHaveLength(2);
    expect(second && teeth && second.x < teeth.x).toBe(true);
    expect(first && teeth && first.x > teeth.x).toBe(true);
  });

  it("shows no numbers where the markings don't say who waits", () => {
    expect(buildScene(junction("signals")).order).toEqual([]);
  });

  it("draws a bike box as a lettered part, not as someone who waits for priority", () => {
    const base = junction("priority");
    const scene = buildScene({
      ...base,
      marks: [...base.marks, { t: "box", x: 0, y: 14, a: 270, w: 6.4, h: 1, on: "road" }],
    });
    expect(scene.badges.some((b) => b.part === "bikebox")).toBe(true);
    expect(scene.order).toHaveLength(2);
  });
});
