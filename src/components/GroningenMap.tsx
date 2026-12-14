/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";

import type { JunctionKind } from "@/lib/junctions";
import { loadMaps, onMapsRefused } from "@/lib/maps-loader";

// The Maps API draws markers itself and needs plain colour values. These mirror the
// --primary, --kind-* and --success tokens in src/styles.css.
const PIN: Record<JunctionKind | "step" | "done" | "outline" | "bike" | "road", string> = {
  step: "#1b4fb6",
  roundabout: "#2456c7",
  signals: "#d2472e",
  priority: "#e3b008",
  plain: "#6d7482",
  done: "#0c7d43",
  outline: "#ffffff",
  // --scene-bikepath and --scene-ink
  bike: "#cf5a3c",
  road: "#141b33",
};

// step pins are small road signs: a rounded square, two units across, centred on the spot
const SIGN = "M-0.72-1H0.72Q1-1 1-0.72V0.72Q1 1 0.72 1H-0.72Q-1 1-1 0.72V-0.72Q-1-1-0.72-1Z";

/** Lines drawn under the pins: the citywide bike space, or a planned route. */
export type MapLine = {
  id: string;
  /** bike = red bike space, road = shared with cars, outline = white edge under a route */
  tone: "bike" | "road" | "outline";
  weight: number;
  opacity?: number;
  paths: [lat: number, lng: number][][];
};

// the Martinitoren, for a map without pins
const CENTRE = { lat: 53.2194, lng: 6.5683 };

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

const pinScale = { step: 16, small: 3.75 } as const;
const pinOutline = { step: 3, small: 1 } as const;

function pinIcon(pin: MapPin, done: boolean): google.maps.Symbol {
  return {
    path: pin.size === "step" ? SIGN : google.maps.SymbolPath.CIRCLE,
    scale: pinScale[pin.size],
    fillColor: done ? PIN.done : PIN[pin.tone],
    fillOpacity: 1,
    strokeColor: PIN.outline,
    strokeWeight: pinOutline[pin.size],
  };
}

export function GroningenMap({
  pins,
  lines,
  frame,
  autoFit = true,
  visited,
  onSelect,
  onMapClick,
}: {
  pins: MapPin[];
  lines?: MapLine[] | undefined;
  /** the map zooms to fit its pins whenever this changes, and not when pins are only filtered */
  frame: string;
  /** Disable automatic framing to preserve the visitor's zoom and position. */
  autoFit?: boolean;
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
    const stop = onMapsRefused(() => setStatus("failed"));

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
            center: pins.length > 0 ? bounds.getCenter() : CENTRE,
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
        if (!autoFit) framedRef.current = null;
        if (autoFit && framedRef.current !== frameRef.current && pins.length > 1) {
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
      stop();
      markers.forEach((m) => m.setMap(null));
      markers.clear();
    };
  }, [pins, autoFit, frame]);

  useEffect(() => {
    if (status !== "ready") return;
    for (const pin of pins) {
      markersRef.current.get(pin.id)?.setIcon(pinIcon(pin, visited.has(pin.id)));
    }
  }, [visited, status, pins]);

  useEffect(() => {
    const map = mapRef.current;
    if (status !== "ready" || !map || !lines) return;
    // one layer per line, added in order: later lines lie on top of earlier ones
    const layers = lines.map((line) => {
      const layer = new google.maps.Data();
      layer.add({
        geometry: new google.maps.Data.MultiLineString(
          line.paths.map((path) => path.map(([lat, lng]) => ({ lat, lng }))),
        ),
      });
      layer.setStyle({
        strokeColor: PIN[line.tone],
        strokeWeight: line.weight,
        strokeOpacity: line.opacity ?? 1,
        clickable: false,
      });
      layer.setMap(map);
      return layer;
    });
    return () => layers.forEach((layer) => layer.setMap(null));
  }, [lines, status]);

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-xl border bg-muted">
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
