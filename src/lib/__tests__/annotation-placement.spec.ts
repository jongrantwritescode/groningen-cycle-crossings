import { describe, expect, it } from "vitest";
import { buildScene } from "@/lib/scene-model";

import type { JunctionData } from "@/lib/junctions";

const crossing: JunctionData = {
  id: "crossing",
  name: "Crossing",
  kind: "plain",
  r: 60,
  ways: [
    { k: "road", c: "main", w: 6, p: [-60, 0, 60, 0] },
    { k: "zebra", c: "local", w: 3, p: [-8, 0, 8, 0] },
  ],
  marks: [],
};

describe("Annotation clearance", () => {
  it("keeps every letter clear of a zebra crossing, including letters for other features", () => {
    const scene = buildScene(crossing);
    expect(scene.badges.some((b) => b.part === "zebra")).toBe(true);
    for (const b of scene.badges) {
      const nearestX = Math.max(260, Math.min(340, b.x));
      expect(Math.hypot(b.x - nearestX, b.y - 300)).toBeGreaterThan(7.5 + 13 + 4);
    }
  });

  it("keeps guided priority circles off the crossing without changing their order", () => {
    const scene = buildScene(crossing, [[[0, 0]], [[4, 0]]]);
    expect(scene.order.map((o) => o.n)).toEqual([1, 2]);
    for (const o of scene.order) {
      const nearestX = Math.max(260, Math.min(340, o.x));
      expect(Math.hypot(o.x - nearestX, o.y - 300)).toBeGreaterThan(7.5 + 11 + 4);
    }
  });

  it("keeps letters clear of a zebra marking recorded as a node", () => {
    const scene = buildScene({
      ...crossing,
      ways: [],
      marks: [{ t: "zebra", x: 0, y: 0, a: 0, w: 8 }],
    });
    expect(scene.badges).toHaveLength(1);
    for (const b of scene.badges) {
      const dx = Math.max(Math.abs(b.x - 300) - 7.5, 0);
      const dy = Math.max(Math.abs(b.y - 300) - 20, 0);
      expect(Math.hypot(dx, dy)).toBeGreaterThan(17);
    }
  });

  it("keeps street text off shark teeth and annotation circles", () => {
    const scene = buildScene(
      {
        ...crossing,
        ways: [{ k: "road", c: "main", n: "Crossing Street", w: 6, p: [-50, 0, 50, 0] }],
        marks: [{ t: "teeth", x: 0, y: 0, a: 0, w: 12, h: 0, on: "road" }],
      },
      [[[0, 0]]],
    );
    expect(scene.labels).toHaveLength(1);
    const label = scene.labels[0];
    if (!label) throw new Error("Missing street name");
    const coords = label.d.match(/-?\d+(?:\.\d+)?/g)?.map(Number);
    const y = coords?.[1];
    if (y === undefined) throw new Error("Missing street label geometry");
    // The teeth span y=270..330; allow the text height and halo too.
    expect(Math.abs(y - 300)).toBeGreaterThan(44);
    for (const b of [...scene.badges, ...scene.order]) {
      const nearestX = Math.max(236, Math.min(364, b.x));
      expect(Math.hypot(b.x - nearestX, b.y - y)).toBeGreaterThan(25);
    }
  });
});
