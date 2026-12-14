import { describe, expect, it } from "vitest";

import { lessonGalleries, mainGallery } from "@/lib/junctions";
import { lessons } from "@/lib/lessons";

describe("See more galleries", () => {
  it("shows six real junctions on the learning tab", () => {
    expect(mainGallery.items).toHaveLength(6);
  });

  it.each(lessons.map((l) => l.id))("has six different real examples for step %s", (id) => {
    const items = lessonGalleries[id]?.items ?? [];
    expect(new Set(items.map((item) => item.junction.id)).size).toBe(6);
  });
});
