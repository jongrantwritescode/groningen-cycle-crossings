import { useCallback, useEffect, useState } from "react";
import {
  defaultOverlays,
  loadOverlays,
  OVERLAY_EVENT,
  OVERLAY_KEY,
  saveOverlay,
  type OverlayPreferences,
} from "@/lib/overlay-preferences";

export function useOverlayPreferences() {
  const [preferences, setPreferences] = useState(defaultOverlays);
  const [saveFailed, setSaveFailed] = useState(false);
  useEffect(() => {
    const sync = () => setPreferences(loadOverlays());
    const storage = (event: StorageEvent) => {
      if (event.key === OVERLAY_KEY || event.key === null) sync();
    };
    sync();
    window.addEventListener(OVERLAY_EVENT, sync);
    window.addEventListener("storage", storage);
    return () => {
      window.removeEventListener(OVERLAY_EVENT, sync);
      window.removeEventListener("storage", storage);
    };
  }, []);
  const change = useCallback((key: keyof OverlayPreferences, enabled: boolean) => {
    const saved = saveOverlay(key, enabled);
    setSaveFailed(!saved);
    setPreferences((prev) => ({ ...prev, [key]: enabled }));
  }, []);
  return { preferences, change, saveFailed };
}
