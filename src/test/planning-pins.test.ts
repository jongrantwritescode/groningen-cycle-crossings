import { describe, expect, it } from "vitest";
import { planningJunctionPins } from "@/lib/planning-pins";

describe("Planning junction dots", () => {
  it("marks every passed junction, including plain crossings", () => {
    const pins = planningJunctionPins([
      {
        at: 0,
        junction: { id: "plain", name: "Small crossing", lat: 53.2, lng: 6.5, kind: "plain" },
      },
      {
        at: 80,
        junction: {
          id: "lights",
          name: "Traffic lights",
          lat: 53.21,
          lng: 6.51,
          kind: "signals",
          f: ["box"],
        },
      },
    ]);
    expect(pins.map((p) => [p.id, p.tone, p.size])).toEqual([
      ["plain", "plain", "small"],
      ["lights", "signals", "small"],
    ]);
    expect(pins[1]?.title).toContain("bike box");
    expect(pins[0]).toMatchObject({ lat: 53.2, lng: 6.5 });
  });
});
