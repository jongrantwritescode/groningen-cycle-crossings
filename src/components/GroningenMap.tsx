/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/hooks/use-i18n";
import { metresPerPixel } from "@/lib/geo";
import { LOAD_STATUS } from "@/lib/kinds";
import { loadMaps, onMapsRefused } from "@/lib/maps-loader";

import type { JunctionKind } from "@/lib/junctions";
import type { MapLine } from "./types/MapLine";
import type { MapPin } from "./types/MapPin";

export type { MapLine } from "./types/MapLine";
export type { MapPin } from "./types/MapPin";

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
// the Martinitoren, for a map without pins
const CENTRE = { lat: 53.2194, lng: 6.5683 };
const PIN_SIZE = { step: "step", small: "small" } as const satisfies Record<
  MapPin["size"],
  MapPin["size"]
>;
const pinScale = { step: 16, small: 3.75 } as const;
/** The zoom that shows the whole city, before the map fits its pins. */
const CITY_ZOOM = 13;
/** A click this many pixels from a junction still reaches it. */
const CLICK_REACH_PIXELS = 24;
/** ...and never less than this many metres, however far the map is zoomed in. */
const MIN_CLICK_REACH_METRES = 40;
/** Room left around the pins when the map zooms to fit them. */
const FIT_PADDING_PIXELS = 50;
const pinOutline = { step: 3, small: 1 } as const;

function pinIcon(pin: MapPin, done: boolean): google.maps.Symbol {
  return {
    path: pin.size === PIN_SIZE.step ? SIGN : google.maps.SymbolPath.CIRCLE,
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
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef(new Map<string, google.maps.Marker>());
  const onSelectRef = useRef(onSelect);
  const onMapClickRef = useRef(onMapClick);
  const frameRef = useRef(frame);
  const framedRef = useRef<string | null>(null);
  const visitedRef = useRef(visited);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(LOAD_STATUS.loading);

  useEffect(() => {
    onSelectRef.current = onSelect;
    onMapClickRef.current = onMapClick;
    frameRef.current = frame;
    visitedRef.current = visited;
  }, [onSelect, onMapClick, visited, frame]);

  useEffect(() => {
    let cancelled = false;
    const markers = markersRef.current;
    const stop = onMapsRefused(() => setStatus(LOAD_STATUS.failed));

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
            zoom: CITY_ZOOM,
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
            const perPixel = metresPerPixel(spot.lat(), map.getZoom() ?? CITY_ZOOM);
            onMapClickRef.current?.(
              spot.lat(),
              spot.lng(),
              Math.max(MIN_CLICK_REACH_METRES, CLICK_REACH_PIXELS * perPixel),
            );
          });
        }
        if (!autoFit) framedRef.current = null;
        if (autoFit && framedRef.current !== frameRef.current && pins.length > 1) {
          framedRef.current = frameRef.current;
          map.fitBounds(bounds, FIT_PADDING_PIXELS);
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
        setStatus((s) => (s === LOAD_STATUS.failed ? s : LOAD_STATUS.ready));
      })
      .catch(() => {
        if (!cancelled) setStatus(LOAD_STATUS.failed);
      });

    return () => {
      cancelled = true;
      stop();
      markers.forEach((m) => m.setMap(null));
      markers.clear();
    };
  }, [pins, autoFit, frame]);

  useEffect(() => {
    if (status !== LOAD_STATUS.ready) return;
    for (const pin of pins) {
      markersRef.current.get(pin.id)?.setIcon(pinIcon(pin, visited.has(pin.id)));
    }
  }, [visited, status, pins]);

  useEffect(() => {
    const map = mapRef.current;
    if (status !== LOAD_STATUS.ready || !map || !lines) return;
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
      <div ref={containerRef} className="absolute inset-0 isolate" aria-label={t("mapLabel")} />
      {status !== LOAD_STATUS.ready && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted p-6 text-center">
          <p className="max-w-xs text-sm text-muted-foreground">
            {status === LOAD_STATUS.loading ? t("mapLoading") : t("mapFailed")}
          </p>
        </div>
      )}
    </div>
  );
}
