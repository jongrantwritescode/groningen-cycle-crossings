import { messages } from "./i18n";

import type { JunctionOnRoute } from "./route-planner";
import type { Messages } from "./i18n";

/**
 * All passed junctions get a dot, including unmarked crossings, not just lights and give-way.
 * `m` is the text of the page's language.
 */
export function planningJunctionPins(
  passed: readonly JunctionOnRoute[],
  m: Messages = messages.en,
) {
  return passed.map(({ junction }) => ({
    id: junction.id,
    lat: junction.lat,
    lng: junction.lng,
    title: `${m.kinds[junction.kind].label}${junction.f?.includes("box") ? ` · ${m.ui.bikeBox}` : ""}: ${junction.name}`,
    tone: junction.kind,
    size: "small" as const,
  }));
}
