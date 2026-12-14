import type { SavedRoute } from "./types/SavedRoute";

export type { SavedRoute } from "./types/SavedRoute";

const KEY = "fietswijs.routes.v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isSavedRoute(row: unknown): row is SavedRoute {
  if (!isRecord(row)) return false;
  return (
    typeof row["id"] === "string" &&
    typeof row["name"] === "string" &&
    typeof row["from"] === "string" &&
    typeof row["to"] === "string" &&
    typeof row["metres"] === "number" &&
    typeof row["savedAt"] === "number"
  );
}

/** Browser only: call from an effect or an event handler. */
export function loadRoutes(): SavedRoute[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isSavedRoute) : [];
  } catch {
    return [];
  }
}

/** Returns false when the browser refuses to store (private mode, full storage). */
export function storeRoutes(routes: readonly SavedRoute[]): boolean {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(routes));
    return true;
  } catch {
    return false;
  }
}

/** The list with one route added on top; a route between the same two spots is replaced. */
export function withRoute(routes: readonly SavedRoute[], route: SavedRoute): SavedRoute[] {
  return [route, ...routes.filter((r) => !(r.from === route.from && r.to === route.to))];
}
