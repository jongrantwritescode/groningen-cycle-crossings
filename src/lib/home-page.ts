import { junctions, lessonGalleries, mainGallery } from "./junctions";
import { JUNCTION_KIND } from "./kinds";

import type { Gallery } from "./types/Gallery";
import type { JunctionKind } from "./types/JunctionKind";
import type { JunctionSummary } from "./types/JunctionSummary";

/** home-page - The home page's search values, its order of junction kinds and its gallery lookup. */

/** The `view` search value of the full map; without it the visitor is on the six guided steps. */
export const EXPLORE_VIEW = "explore";

/** The gallery key of the home page's own "See more" gallery; any other key is a lesson id. */
export const MAIN_GALLERY_ID = "main";

/** The order of the kinds of junction in the legend and the junction picker. */
export const kindOrder: JunctionKind[] = [
  JUNCTION_KIND.roundabout,
  JUNCTION_KIND.signals,
  JUNCTION_KIND.priority,
  JUNCTION_KIND.plain,
];

function countOf(kind: JunctionKind): number {
  return junctions.filter((j) => j.kind === kind).length;
}

/** How many dotted junctions of each kind the map shows. */
export const kindCount: Record<JunctionKind, number> = {
  roundabout: countOf(JUNCTION_KIND.roundabout),
  signals: countOf(JUNCTION_KIND.signals),
  priority: countOf(JUNCTION_KIND.priority),
  plain: countOf(JUNCTION_KIND.plain),
};

/** The gallery that a gallery key names, or null when the key is null or names none. */
export function galleryFor(key: string | null): Gallery | null {
  if (key === null) return null;
  if (key === MAIN_GALLERY_ID) return mainGallery;
  return lessonGalleries[key] ?? null;
}

/** The dotted or smaller junction with this id, or null when there is none. */
export function junctionById(
  id: string | null,
  minor: readonly JunctionSummary[],
): JunctionSummary | null {
  return junctions.find((j) => j.id === id) ?? minor.find((j) => j.id === id) ?? null;
}
