import type { JunctionOnRoute } from "./route-planner";
import { kinds } from "./rules";

/** All passed junctions get a dot, including unmarked crossings, not just lights and give-way. */
export function planningJunctionPins(passed: readonly JunctionOnRoute[]) {
  return passed.map(({ junction }) => ({
    id: junction.id,
    lat: junction.lat,
    lng: junction.lng,
    title: `${kinds[junction.kind].label}${junction.f?.includes("box") ? " · bike box" : ""}: ${junction.name}`,
    tone: junction.kind,
    size: "small" as const,
  }));
}
