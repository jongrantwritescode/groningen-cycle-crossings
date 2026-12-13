/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";

import type { JunctionKind, JunctionSummary } from "@/lib/junctions";

declare global {
  interface Window {
    __fietswijsMapsReady?: () => void;
    gm_authFailure?: () => void;
  }
}

// The Maps API draws markers itself and needs plain colour values. These mirror the
// --kind-* and --success tokens in src/styles.css.
const PIN: Record<JunctionKind | "done" | "outline", string> = {
  roundabout: "#2456c7",
  signals: "#d2472e",
  priority: "#e3b008",
  plain: "#6d7482",
  done: "#2f9e5c",
  outline: "#ffffff",
};

let mapsLoader: Promise<void> | null = null;

function loadMaps(): Promise<void> {
  if (mapsLoader) return mapsLoader;
  mapsLoader = new Promise<void>((resolve, reject) => {
    const key: unknown = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
    const channel: unknown = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"];
    if (typeof key !== "string" || key === "") {
      reject(new Error("Google Maps key is missing"));
      return;
    }
    window.__fietswijsMapsReady = () => resolve();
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

function pinIcon(kind: JunctionKind, big: boolean, done: boolean): google.maps.Symbol {
  return {
    path: google.maps.SymbolPath.CIRCLE,
    scale: big ? 11 : 6,
    fillColor: done ? PIN.done : PIN[kind],
    fillOpacity: 1,
    strokeColor: PIN.outline,
    strokeWeight: big ? 3.5 : 2,
  };
}

export function GroningenMap({
  junctions,
  featuredIds,
  visited,
  onSelect,
}: {
  /** every junction gets a small dot */
  junctions: JunctionSummary[];
  /** these get a bigger dot */
  featuredIds: ReadonlySet<string>;
  visited: ReadonlySet<string>;
  onSelect: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef(new Map<string, google.maps.Marker>());
  const onSelectRef = useRef(onSelect);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    let cancelled = false;
    const markers = markersRef.current;
    window.gm_authFailure = () => setStatus("failed");

    loadMaps()
      .then(() => {
        const el = containerRef.current;
        if (cancelled || !el) return;
        const bounds = new google.maps.LatLngBounds();
        junctions.forEach((j) => {
          if (featuredIds.has(j.id)) bounds.extend({ lat: j.lat, lng: j.lng });
        });
        const map = new google.maps.Map(el, {
          center: bounds.getCenter(),
          zoom: 13,
          clickableIcons: false,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }],
        });
        map.fitBounds(bounds, 40);
        junctions.forEach((j) => {
          const big = featuredIds.has(j.id);
          const marker = new google.maps.Marker({
            map,
            position: { lat: j.lat, lng: j.lng },
            title: j.name,
            icon: pinIcon(j.kind, big, false),
            zIndex: big ? 2 : 1,
          });
          marker.addListener("click", () => onSelectRef.current(j.id));
          markers.set(j.id, marker);
        });
        setStatus((s) => (s === "failed" ? s : "ready"));
      })
      .catch(() => {
        if (!cancelled) setStatus("failed");
      });

    return () => {
      cancelled = true;
      markers.forEach((m) => m.setMap(null));
      markers.clear();
    };
  }, [junctions, featuredIds]);

  useEffect(() => {
    if (status !== "ready") return;
    for (const j of junctions) {
      markersRef.current.get(j.id)?.setIcon(pinIcon(j.kind, featuredIds.has(j.id), visited.has(j.id)));
    }
  }, [visited, status, junctions, featuredIds]);

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-2xl border-2 border-foreground bg-muted shadow-pop">
      <div ref={containerRef} className="absolute inset-0 isolate" aria-label="Map of Groningen" />
      {status !== "ready" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted p-6 text-center">
          <p className="max-w-xs text-sm text-muted-foreground">
            {status === "loading"
              ? "Loading the map of Groningen…"
              : "The map couldn't load right now. You can still open every junction from the list and the picker."}
          </p>
        </div>
      )}
    </div>
  );
}
