/** Local-only learning progress: lesson ids and real junction ids share one visited set. */
export const PROGRESS_KEY = "fietswijs.progress.v1";
export const PROGRESS_EVENT = "fietswijs-progress-changed";

export function parseProgress(raw: string | null): ReadonlySet<string> {
  try {
    const parsed: unknown = JSON.parse(raw ?? "[]");
    return new Set(
      Array.isArray(parsed)
        ? parsed.filter(
            (id): id is string => typeof id === "string" && id.length > 0 && id.length <= 200,
          )
        : [],
    );
  } catch {
    return new Set();
  }
}

/** Call only from an effect or an event handler, never during render. */
export function loadProgress(): ReadonlySet<string> {
  try {
    return parseProgress(window.localStorage.getItem(PROGRESS_KEY));
  } catch {
    return new Set();
  }
}

/** Merge first so visits on another page or browser tab are not overwritten. */
export function recordVisits(ids: readonly string[]): boolean {
  try {
    const visited = new Set(loadProgress());
    ids.forEach((id) => visited.add(id));
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify([...visited]));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
    return true;
  } catch {
    return false;
  }
}
