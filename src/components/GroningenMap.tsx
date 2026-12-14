import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/hooks/use-i18n";
import { addControls, baseMapLayer, followSize, loadLeaflet, metresPerPixel } from "@/lib/base-map";
import { CITY_CENTRE } from "@/lib/geo";
import { LOAD_STATUS } from "@/lib/kinds";

import type * as Leaflet from "leaflet";

import type { LeafletModule } from "@/lib/base-map";
import type { JunctionKind } from "@/lib/junctions";
import type { MapLine } from "./types/MapLine";
import type { MapLoadStatus } from "./types/MapLoadStatus";
import type { MapPin } from "./types/MapPin";
import type { PlacedPin } from "./types/PlacedPin";

export type { MapLine } from "./types/MapLine";
export type { MapPin } from "./types/MapPin";

/** GroningenMap - The Leaflet map of Groningen, with its junction pins and the lines drawn under them. */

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

const PIN_SIZE = { step: "step", small: "small" } as const satisfies Record<
  MapPin["size"],
  MapPin["size"]
>;
/** The tone of a step pin, which isn't a kind of junction. */
const STEP_TONE = "step";
/** The zoom that shows the whole city, before the map fits its pins. */
const CITY_ZOOM = 13;
/** A click this many pixels from a junction still reaches it. */
const CLICK_REACH_PIXELS = 24;
/** ...and never less than this many metres, however far the map is zoomed in. */
const MIN_CLICK_REACH_METRES = 40;
/** Room left around the pins when the map zooms to fit them. */
const FIT_PADDING_PIXELS = 50;
/** How far a dot's name sits above the dot. */
const TOOLTIP_LIFT_PIXELS = 4;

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
    fillColor: done ? PIN.done : pin.tone === STEP_TONE ? PIN.roundabout : PIN[pin.tone],
    fillOpacity: 1,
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
  const leafletRef = useRef<LeafletModule | null>(null);
  const mapRef = useRef<Leaflet.Map | null>(null);
  const dotsRef = useRef<Leaflet.Renderer | null>(null);
  const placedRef = useRef(new Map<string, PlacedPin>());
  const onSelectRef = useRef(onSelect);
  const onMapClickRef = useRef(onMapClick);
  const frameRef = useRef(frame);
  const framedRef = useRef<string | null>(null);
  const visitedRef = useRef(visited);
  const [status, setStatus] = useState<MapLoadStatus>(LOAD_STATUS.loading);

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
            center: pins.length > 0 ? bounds.getCenter() : CITY_CENTRE,
            zoom: CITY_ZOOM,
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
            const reach = Math.max(
              MIN_CLICK_REACH_METRES,
              CLICK_REACH_PIXELS * metresPerPixel(lat, created.getZoom()),
            );
            onMapClickRef.current?.(lat, lng, reach);
          });
          mapRef.current = map;
        }
        unfollow = followSize(map, el);
        if (!autoFit) framedRef.current = null;
        if (autoFit && framedRef.current !== frameRef.current && pins.length > 1) {
          framedRef.current = frameRef.current;
          map.fitBounds(bounds, { padding: [FIT_PADDING_PIXELS, FIT_PADDING_PIXELS] });
        }
        for (const pin of pins) {
          const done = visitedRef.current.has(pin.id);
          const layer =
            pin.size === PIN_SIZE.step
              ? L.marker([pin.lat, pin.lng], { icon: stepIcon(L, pin, done), title: pin.title })
              : L.circleMarker([pin.lat, pin.lng], {
                  ...dotStyle(pin, done),
                  pane: DOT_PANE,
                  ...(dotsRef.current ? { renderer: dotsRef.current } : {}),
                  // a click on a dot opens it, and is not also a click on the map
                  bubblingMouseEvents: false,
                }).bindTooltip(pin.title, { direction: "top", offset: [0, -TOOLTIP_LIFT_PIXELS] });
          layer.on("click", () => onSelectRef.current(pin.id));
          layer.addTo(map);
          placed.set(pin.id, { pin, layer });
        }
        setStatus(LOAD_STATUS.ready);
      })
      .catch(() => {
        if (!cancelled) setStatus(LOAD_STATUS.failed);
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
    if (status !== LOAD_STATUS.ready || !L) return;
    for (const { pin, layer } of placedRef.current.values()) {
      const done = visited.has(pin.id);
      if ("setIcon" in layer) layer.setIcon(stepIcon(L, pin, done));
      else layer.setStyle(dotStyle(pin, done));
    }
  }, [visited, status, pins]);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (status !== LOAD_STATUS.ready || !L || !map || !lines) return;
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
    if (status !== LOAD_STATUS.ready || !L || !map) return;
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
