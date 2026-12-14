import { useCallback, useEffect, useState } from "react";
import { loadProgress, PROGRESS_EVENT, PROGRESS_KEY, recordVisits } from "@/lib/visited-progress";

/** Restore after hydration; only explicit visits write progress, never the initial empty state. */
export function useVisitedProgress() {
  const [visited, setVisited] = useState<ReadonlySet<string>>(() => new Set());
  const [saveFailed, setSaveFailed] = useState(false);
  useEffect(() => {
    const sync = () => setVisited((prev) => new Set([...prev, ...loadProgress()]));
    const onStorage = (event: StorageEvent) => {
      if (event.key === PROGRESS_KEY) sync();
    };
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  const visit = useCallback((...ids: string[]) => {
    const saved = recordVisits(ids);
    setSaveFailed(!saved);
    setVisited((prev) => new Set([...prev, ...ids]));
  }, []);
  return { visited, visit, saveFailed };
}
