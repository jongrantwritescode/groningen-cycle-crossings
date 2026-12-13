import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { lessons } from "@/lib/lessons";

describe("the six steps", () => {
  it.each(lessons.map((l) => [l.id, l] as const))(
    "%s is drawn from a real junction and numbers everyone in its who-goes-first list",
    (_id, lesson) => {
      expect(existsSync(`public/junctions/${lesson.junction.id}.json`)).toBe(true);
      expect(lesson.spots).toHaveLength(lesson.order.length);
      expect(lesson.spots.every((spots) => spots.length > 0)).toBe(true);
    },
  );
});
