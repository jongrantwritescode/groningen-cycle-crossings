/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";

import type { JunctionKind } from "@/lib/junctions";

declare global {
  interface Window {
    __fietswijsMapsReady?: () => void;
    gm_authFailure?: () => void;
  }
}

// The Maps API draws markers itself and needs plain colour values. These mirror the
// --primary, --kind-* and --success tokens in src/styles.css.
const PIN: Record<JunctionKind | "step" | "done" | "outline", string> = {
  step: "#1f4fbf",
  roundabout: "#2456c7",
  signals: "#d2472e",
  priority: "#e3b008",
  plain: "#6d7482",
  done: "#2f9e5c",
  outline: "#ffffff",
};

export type MapPin = {
  id: string;
  lat: number;
  lng: number;
  title: string;
  tone: JunctionKind | "step";
  /** step = large pin with its step number, small = dot */
  size: "step" | "small";
  /** step number, shown on step pins */
  label?: string;
};

const pinScale = { step: 17, small: 3.75 } as const;
const pinOutline = { step: 4, small: 1 } as const;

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

function pinIcon(pin: MapPin, done: boolean): google.maps.Symbol {
  return {
    path: google.maps.SymbolPath.CIRCLE,
    scale: pinScale[pin.size],
    fillColor: done ? PIN.done : PIN[pin.tone],
    fillOpacity: 1,
    strokeColor: PIN.outline,
    strokeWeight: pinOutline[pin.size],
  };
}

export function GroningenMap({
  pins,
  frame,
  visited,
  onSelect,
  onMapClick,
}: {
  pins: MapPin[];
  /** the map zooms to fit its pins whenever this changes, and not when pins are only filtered */
  frame: string;
  visited: ReadonlySet<string>;
  onSelect: (id: string) => void;
  /** a click beside the pins: where it landed and how far (in metres) a click may be off at this zoom */
  onMapClick?: ((lat: number, lng: number, reach: number) => void) | undefined;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef(new Map<string, google.maps.Marker>());
  const onSelectRef = useRef(onSelect);
  const onMapClickRef = useRef(onMapClick);
  const frameRef = useRef(frame);
  const framedRef = useRef<string | null>(null);
  const visitedRef = useRef(visited);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    onSelectRef.current = onSelect;
    onMapClickRef.current = onMapClick;
    frameRef.current = frame;
    visitedRef.current = visited;
  }, [onSelect, onMapClick, visited, frame]);

  useEffect(() => {
    let cancelled = false;
    const markers = markersRef.current;
    window.gm_authFailure = () => setStatus("failed");

    loadMaps()
      .then(() => {
        const el = containerRef.current;
        if (cancelled || !el) return;
        const bounds = new google.maps.LatLngBounds();
        pins.forEach((p) => bounds.extend({ lat: p.lat, lng: p.lng }));
        const created = mapRef.current === null;
        const map =
          mapRef.current ??
          new google.maps.Map(el, {
            center: bounds.getCenter(),
            zoom: 13,
            clickableIcons: false,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
            styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }],
          });
        mapRef.current = map;
        if (created) {
          map.addListener("click", (event: google.maps.MapMouseEvent) => {
            const spot = event.latLng;
            if (!spot) return;
            // about 24 pixels at the current zoom, and never less than 40 m
            const metresPerPixel =
              (156_543 * Math.cos((spot.lat() * Math.PI) / 180)) / 2 ** (map.getZoom() ?? 13);
            onMapClickRef.current?.(spot.lat(), spot.lng(), Math.max(40, 24 * metresPerPixel));
          });
        }
        if (framedRef.current !== frameRef.current && pins.length > 0) {
          framedRef.current = frameRef.current;
          map.fitBounds(bounds, 50);
        }
        pins.forEach((pin) => {
          const marker = new google.maps.Marker({
            map,
            position: { lat: pin.lat, lng: pin.lng },
            title: pin.title,
            icon: pinIcon(pin, visitedRef.current.has(pin.id)),
            ...(pin.label
              ? { label: { text: pin.label, color: PIN.outline, fontWeight: "700" } }
              : {}),
          });
          marker.addListener("click", () => onSelectRef.current(pin.id));
          markers.set(pin.id, marker);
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
  }, [pins]);

  useEffect(() => {
    if (status !== "ready") return;
    for (const pin of pins) {
      markersRef.current.get(pin.id)?.setIcon(pinIcon(pin, visited.has(pin.id)));
    }
  }, [visited, status, pins]);

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-2xl border-2 border-foreground bg-muted shadow-pop">
      <div ref={containerRef} className="absolute inset-0 isolate" aria-label="Map of Groningen" />
      {status !== "ready" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted p-6 text-center">
          <p className="max-w-xs text-sm text-muted-foreground">
            {status === "loading"
              ? "Loading the map of Groningen…"
              : "The map couldn't load right now. You can still open everything from the list beside it."}
          </p>
        </div>
      )}
    </div>
  );
}
