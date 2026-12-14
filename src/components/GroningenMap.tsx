import type * as Leaflet from "leaflet";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/hooks/use-i18n";
import {
  addControls,
  baseMapLayer,
  followSize,
  loadLeaflet,
  metresPerPixel,
  type LeafletModule,
} from "@/lib/base-map";
import type { JunctionKind } from "@/lib/junctions";

// Leaflet paints dots and lines on a canvas, which needs plain colour values. These mirror the
// --kind-* and --success tokens in src/styles.css. Step pins are HTML and use .sign-tile itself.
const PIN: Record<JunctionKind | "done" | "outline" | "bike" | "road", string> = {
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
const CENTRE: [number, number] = [53.2194, 6.5683];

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

// dots lie in their own layer, above the lines and below the step pins
const DOT_PANE = "dots";

/** A step pin: a small blue road sign with its step number, green once visited. */
function stepIcon(L: LeafletModule, pin: MapPin, done: boolean): Leaflet.DivIcon {
  const sign = document.createElement("span");
  sign.className = `sign-tile${done ? " is-done" : ""} flex h-8 w-8 items-center justify-center rounded-md font-display text-sm font-extrabold shadow-pop`;
  sign.textContent = pin.label ?? "";
  return L.divIcon({ html: sign, className: "", iconSize: [32, 32], iconAnchor: [16, 16] });
}

function dotStyle(pin: MapPin, done: boolean): Leaflet.CircleMarkerOptions {
  return {
    radius: 3.75,
    color: PIN.outline,
    weight: 1,
    fillColor: done ? PIN.done : pin.tone === "step" ? PIN.roundabout : PIN[pin.tone],
    fillOpacity: 1,
  };
}

type Placed = { pin: MapPin; layer: Leaflet.Marker | Leaflet.CircleMarker };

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
  const leafletRef = useRef<LeafletModule | null>(null);
  const mapRef = useRef<Leaflet.Map | null>(null);
  const dotsRef = useRef<Leaflet.Renderer | null>(null);
  const placedRef = useRef(new Map<string, Placed>());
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
    let unfollow = () => {};
    const placed = placedRef.current;

    loadLeaflet()
      .then((L) => {
        const el = containerRef.current;
        if (cancelled || !el) return;
        leafletRef.current = L;
        const bounds = L.latLngBounds(pins.map((p): [number, number] => [p.lat, p.lng]));
        let map = mapRef.current;
        if (!map) {
          map = L.map(el, {
            center: pins.length > 0 ? bounds.getCenter() : CENTRE,
            zoom: 13,
            preferCanvas: true,
            zoomControl: false,
          });
          baseMapLayer(L, "map").addTo(map);
          const pane = map.createPane(DOT_PANE);
          pane.style.zIndex = "450";
          // a few pixels of slack around each small dot, so it is easy to click
          dotsRef.current = L.canvas({ pane: DOT_PANE, tolerance: 5 });
          const created = map;
          created.on("click", (event: Leaflet.LeafletMouseEvent) => {
            const { lat, lng } = event.latlng;
            // about 24 pixels at the current zoom, and never less than 40 m
            const reach = Math.max(40, 24 * metresPerPixel(lat, created.getZoom()));
            onMapClickRef.current?.(lat, lng, reach);
          });
          mapRef.current = map;
        }
        unfollow = followSize(map, el);
        if (!autoFit) framedRef.current = null;
        if (autoFit && framedRef.current !== frameRef.current && pins.length > 1) {
          framedRef.current = frameRef.current;
          map.fitBounds(bounds, { padding: [50, 50] });
        }
        for (const pin of pins) {
          const done = visitedRef.current.has(pin.id);
          const layer =
            pin.size === "step"
              ? L.marker([pin.lat, pin.lng], { icon: stepIcon(L, pin, done), title: pin.title })
              : L.circleMarker([pin.lat, pin.lng], {
                  ...dotStyle(pin, done),
                  pane: DOT_PANE,
                  ...(dotsRef.current ? { renderer: dotsRef.current } : {}),
                  // a click on a dot opens it, and is not also a click on the map
                  bubblingMouseEvents: false,
                }).bindTooltip(pin.title, { direction: "top", offset: [0, -4] });
          layer.on("click", () => onSelectRef.current(pin.id));
          layer.addTo(map);
          placed.set(pin.id, { pin, layer });
        }
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("failed");
      });

    return () => {
      cancelled = true;
      unfollow();
      placed.forEach(({ layer }) => layer.remove());
      placed.clear();
    };
  }, [pins, autoFit, frame]);

  useEffect(() => {
    const L = leafletRef.current;
    if (status !== "ready" || !L) return;
    for (const { pin, layer } of placedRef.current.values()) {
      const done = visited.has(pin.id);
      if ("setIcon" in layer) layer.setIcon(stepIcon(L, pin, done));
      else layer.setStyle(dotStyle(pin, done));
    }
  }, [visited, status, pins]);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (status !== "ready" || !L || !map || !lines) return;
    // added in order: later lines lie on top of earlier ones, and all lie under the dots
    const drawn = lines.map((line) =>
      L.polyline(line.paths, {
        color: PIN[line.tone],
        weight: line.weight,
        opacity: line.opacity ?? 1,
        interactive: false,
      }).addTo(map),
    );
    return () => drawn.forEach((line) => line.remove());
  }, [lines, status]);

  // zoom buttons and credits, again whenever the language changes
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (status !== "ready" || !L || !map) return;
    return addControls(L, map, "map", {
      zoomIn: t("zoomIn"),
      zoomOut: t("zoomOut"),
      map: t("viewMap"),
      aerial: t("aerialPhoto"),
      bikeData: t("bikeData"),
    });
  }, [t, status]);

  // the map itself lives as long as the component; declared last, so pins and lines go first
  useEffect(
    () => () => {
      mapRef.current?.remove();
      mapRef.current = null;
    },
    [],
  );

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-xl border bg-muted">
      <div ref={containerRef} className="absolute inset-0 isolate" aria-label={t("mapLabel")} />
      {status !== "ready" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted p-6 text-center">
          <p className="max-w-xs text-sm text-muted-foreground">
            {status === "loading" ? t("mapLoading") : t("mapFailed")}
          </p>
        </div>
      )}
    </div>
  );
}
