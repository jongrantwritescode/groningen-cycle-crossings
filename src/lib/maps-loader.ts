/// <reference types="google.maps" />

declare global {
  interface Window {
    __fietswijsMapsReady?: () => void;
    gm_authFailure?: () => void;
  }
}

let mapsLoader: Promise<void> | null = null;
let authFailed = false;
const authListeners = new Set<() => void>();

/** Loads the Maps JavaScript API once (browser only); the map and street view share it. */
export function loadMaps(): Promise<void> {
  if (mapsLoader) return mapsLoader;
  mapsLoader = new Promise<void>((resolve, reject) => {
    const key: unknown = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
    const channel: unknown = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"];
    if (typeof key !== "string" || key === "") {
      reject(new Error("Google Maps key is missing"));
      return;
    }
    window.__fietswijsMapsReady = () => resolve();
    // Google calls this when it refuses the key for this website
    window.gm_authFailure = () => {
      authFailed = true;
      authListeners.forEach((listener) => listener());
    };
    const params = new URLSearchParams({
      key,
      loading: "async",
      callback: "__fietswijsMapsReady",
      language: "en",
      region: "NL",
    });
    if (typeof channel === "string" && channel !== "") params.set("channel", channel);
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
    script.async = true;
    script.onerror = () => reject(new Error("Google Maps failed to load"));
    document.head.appendChild(script);
  });
  return mapsLoader;
}

/** Calls back when Google refuses to show maps here (at once if it already has); returns an unsubscribe. */
export function onMapsRefused(listener: () => void): () => void {
  if (authFailed) listener();
  authListeners.add(listener);
  return () => {
    authListeners.delete(listener);
  };
}
