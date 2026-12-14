import type { OverlayPreferences } from "./types/OverlayPreferences";

export type { OverlayPreferences } from "./types/OverlayPreferences";

export const OVERLAY_KEY = "fietswijs.overlays.v1";
export const OVERLAY_EVENT = "fietswijs-overlays-changed";
export const defaultOverlays: OverlayPreferences = { annotations: true, traffic: true };

export function parseOverlays(raw: string | null): OverlayPreferences {
  try {
    const value: unknown = JSON.parse(raw ?? "null");
    if (!value || typeof value !== "object") return { ...defaultOverlays };
    return {
      annotations:
        "annotations" in value && typeof value.annotations === "boolean" ? value.annotations : true,
      traffic: "traffic" in value && typeof value.traffic === "boolean" ? value.traffic : true,
    };
  } catch {
    return { ...defaultOverlays };
  }
}

/** Read only after hydration or in an event handler. */
export function loadOverlays(): OverlayPreferences {
  try {
    return parseOverlays(window.localStorage.getItem(OVERLAY_KEY));
  } catch {
    return { ...defaultOverlays };
  }
}

export function saveOverlay(key: keyof OverlayPreferences, enabled: boolean): boolean {
  try {
    const next = { ...loadOverlays(), [key]: enabled };
    window.localStorage.setItem(OVERLAY_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(OVERLAY_EVENT));
    return true;
  } catch {
    return false;
  }
}
