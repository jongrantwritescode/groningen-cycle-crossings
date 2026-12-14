/** A planned route the visitor chose to keep. Kept in this browser only (local storage) for now. */
export type SavedRoute = {
  id: string;
  name: string;
  /** a junction id or "lat,lng", as in the planning page's address */
  from: string;
  to: string;
  metres: number;
  savedAt: number;
};

const KEY = "fietswijs.routes.v1";

function isSavedRoute(value: unknown): value is SavedRoute {
  if (typeof value !== "object" || value === null) return false;
  const row = value as Record<string, unknown>;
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
