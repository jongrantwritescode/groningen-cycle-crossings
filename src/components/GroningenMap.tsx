/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";

import type { Intersection } from "@/lib/intersections";

declare global {
  interface Window {
    __fietswijsMapsReady?: () => void;
    gm_authFailure?: () => void;
  }
}

// The Maps API draws markers itself and needs plain colour values (matches the theme's
// sign blue, success green and paper white).
const PIN = { todo: "#1f4fbf", done: "#2f9e5c", outline: "#ffffff" };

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

function pinIcon(done: boolean): google.maps.Symbol {
  return {
    path: google.maps.SymbolPath.CIRCLE,
    scale: 17,
    fillColor: done ? PIN.done : PIN.todo,
    fillOpacity: 1,
    strokeColor: PIN.outline,
    strokeWeight: 4,
  };
}

export function GroningenMap({
  intersections,
  visited,
  onSelect,
}: {
  intersections: Intersection[];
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
        intersections.forEach((i) => bounds.extend({ lat: i.lat, lng: i.lng }));
        const map = new google.maps.Map(el, {
          center: bounds.getCenter(),
          zoom: 13,
          clickableIcons: false,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }],
        });
        map.fitBounds(bounds, 70);
        intersections.forEach((i, index) => {
          const marker = new google.maps.Marker({
            map,
            position: { lat: i.lat, lng: i.lng },
            title: `${i.title} — ${i.location}`,
            label: { text: String(index + 1), color: PIN.outline, fontWeight: "700" },
            icon: pinIcon(false),
          });
          marker.addListener("click", () => onSelectRef.current(i.id));
          markers.set(i.id, marker);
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
  }, [intersections]);

  useEffect(() => {
    if (status !== "ready") return;
    markersRef.current.forEach((marker, id) => marker.setIcon(pinIcon(visited.has(id))));
  }, [visited, status]);

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-2xl border-2 border-foreground bg-muted shadow-pop">
      <div ref={containerRef} className="absolute inset-0 isolate" aria-label="Map of Groningen" />
      {status !== "ready" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted p-6 text-center">
          <p className="max-w-xs text-sm text-muted-foreground">
            {status === "loading"
              ? "Loading the map of Groningen…"
              : "The map couldn't load right now. You can still open every junction from the list."}
          </p>
        </div>
      )}
    </div>
  );
}
