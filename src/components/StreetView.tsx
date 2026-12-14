import { Camera, ExternalLink, Map as MapIcon, PencilRuler } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useI18n } from "@/hooks/use-i18n";
import {
  addControls,
  baseMapLayer,
  followSize,
  loadLeaflet,
  MAX_ZOOM,
  zoomToFit,
} from "@/lib/base-map";
import { METRES_PER_DEGREE_LAT, METRES_PER_DEGREE_LNG } from "@/lib/geo";
import { LOAD_STATUS } from "@/lib/kinds";
import { loadMaps, onMapsRefused } from "@/lib/maps-loader";
import { cn } from "@/lib/utils";

import type * as Leaflet from "leaflet";

import type { ReactNode } from "react";
import type { BaseMap, LeafletModule } from "@/lib/base-map";
import type { JunctionViewMode } from "./types/JunctionViewMode";
import type { MapLoadStatus } from "./types/MapLoadStatus";
import type { StreetViewStatus } from "./types/StreetViewStatus";

/** StreetView - A junction's drawing, with a switch to a map and to street view photos of the same spot. */

const VIEW_MODE = {
  drawing: "drawing",
  map: "map",
  street: "street",
} as const satisfies Record<JunctionViewMode, JunctionViewMode>;

/** The status that the Street View service rejects with when it has no photos near the spot. */
const NO_PANORAMA_NEARBY = "ZERO_RESULTS";

function errorCode(error: unknown): unknown {
  return typeof error === "object" && error !== null && "code" in error ? error.code : undefined;
}

const messages = {
  loading: "streetLoading",
  none: "streetNone",
  failed: "streetFailed",
} as const satisfies Record<Exclude<StreetViewStatus, "ready">, string>;

function Panorama({ lat, lng, name }: { lat: number; lng: number; name: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<StreetViewStatus>(LOAD_STATUS.loading);

  useEffect(() => {
    let cancelled = false;
    const stop = onMapsRefused(() => setStatus(LOAD_STATUS.failed));
    loadMaps()
      .then(() =>
        new google.maps.StreetViewService().getPanorama({
          location: { lat, lng },
          radius: 60,
          preference: google.maps.StreetViewPreference.NEAREST,
          sources: [google.maps.StreetViewSource.OUTDOOR],
        }),
      )
      .then(({ data }) => {
        const el = ref.current;
        const pano = data.location?.pano;
        if (cancelled || !el) return;
        if (!pano) {
          setStatus(LOAD_STATUS.none);
          return;
        }
        // every view of a junction starts facing north, like the drawing
        new google.maps.StreetViewPanorama(el, {
          pano,
          pov: { heading: 0, pitch: -5 },
          zoom: 0,
          addressControl: false,
          fullscreenControl: false,
          motionTracking: false,
          motionTrackingControl: false,
        });
        setStatus((s) => (s === LOAD_STATUS.failed ? s : LOAD_STATUS.ready));
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setStatus(errorCode(error) === NO_PANORAMA_NEARBY ? LOAD_STATUS.none : LOAD_STATUS.failed);
      });
    return () => {
      cancelled = true;
      stop();
    };
  }, [lat, lng]);

  return (
    <div className="relative aspect-square bg-card">
      <div
        ref={ref}
        className="absolute inset-0 isolate"
        aria-label={t("streetViewOf", { name })}
      />
      {status !== LOAD_STATUS.ready && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-card p-6 text-center text-sm text-muted-foreground">
          <p>{t(messages[status])}</p>
          {status !== LOAD_STATUS.loading && (
            <a
              href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-primary underline"
            >
              {t("openInGoogleMaps")} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

/** A top-down map of the same square of ground as the drawing: same centre, same scale, north up. */
function TopDownMap({
  lat,
  lng,
  radius,
  name,
  overlay,
}: {
  lat: number;
  lng: number;
  radius: number;
  name: string;
  overlay?: ReactNode;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  // the element on the map that covers the drawing's square of ground; the overlay renders into it
  const [square, setSquare] = useState<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<MapLoadStatus>(LOAD_STATUS.loading);
  const [base, setBase] = useState<BaseMap>("map");
  // the map once made, with its two base maps: the map and the aerial photo
  const [made, setMade] = useState<{
    L: LeafletModule;
    map: Leaflet.Map;
    layers: Record<BaseMap, Leaflet.TileLayer>;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    let map: Leaflet.Map | null = null;
    let unfollow = () => {};
    loadLeaflet()
      .then((L) => {
        const el = ref.current;
        if (cancelled || !el) return;
        // the drawing shows 2 x radius metres across its width; pick the zoom that does the same
        const created = L.map(el, {
          center: [lat, lng],
          zoom: zoomToFit(lat, 2 * radius, Math.max(el.clientWidth, 1)),
          maxZoom: MAX_ZOOM,
          // any zoom, not only whole steps, and no zoom animation: the square follows each step
          zoomSnap: 0,
          zoomDelta: 0.5,
          zoomAnimation: false,
          zoomControl: false,
        });
        map = created;
        unfollow = followSize(created, el);

        // Same metres-per-degree as scripts/build_junctions.py, so the overlay lands where it was measured.
        const north = radius / METRES_PER_DEGREE_LAT;
        const east = radius / METRES_PER_DEGREE_LNG;
        const bounds = L.latLngBounds([lat - north, lng - east], [lat + north, lng + east]);
        const div = L.DomUtil.create("div", "", created.getPane("overlayPane"));
        div.style.position = "absolute";
        div.style.pointerEvents = "none";
        // on every zoom: keeps the square glued to its ground (panning moves the whole pane)
        const place = () => {
          const nw = created.latLngToLayerPoint(bounds.getNorthWest());
          const se = created.latLngToLayerPoint(bounds.getSouthEast());
          L.DomUtil.setPosition(div, nw);
          div.style.width = `${se.x - nw.x}px`;
          div.style.height = `${se.y - nw.y}px`;
        };
        place();
        created.on("zoom viewreset", place);
        setSquare(div);
        setMade({
          L,
          map: created,
          layers: { map: baseMapLayer(L, "map"), aerial: baseMapLayer(L, "aerial") },
        });
        setStatus(LOAD_STATUS.ready);
      })
      .catch(() => {
        if (!cancelled) setStatus(LOAD_STATUS.failed);
      });
    return () => {
      cancelled = true;
      unfollow();
      map?.remove();
      setMade(null);
      setSquare(null);
    };
  }, [lat, lng, radius]);

  // the chosen base map, with zoom buttons and credits in the visitor's language
  useEffect(() => {
    if (!made) return;
    const { L, map, layers } = made;
    for (const [id, layer] of Object.entries(layers)) {
      if (id === base) layer.addTo(map);
      else layer.remove();
    }
    return addControls(L, map, base, {
      zoomIn: t("zoomIn"),
      zoomOut: t("zoomOut"),
      map: t("viewMap"),
      aerial: t("aerialPhoto"),
      bikeData: t("bikeData"),
    });
  }, [made, base, t]);

  return (
    <div className="relative aspect-square bg-card">
      <div ref={ref} className="absolute inset-0 isolate" aria-label={t("mapOf", { name })} />
      {square && overlay ? createPortal(overlay, square) : null}
      {status === LOAD_STATUS.ready && (
        <div
          role="group"
          aria-label={t("mapOrAerialPhoto")}
          className="absolute right-2 top-2 z-10 flex gap-0.5 rounded-md border bg-card p-0.5 text-xs shadow-pop"
        >
          {baseChoices.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={base === id}
              onClick={() => setBase(id)}
              className={cn(
                "rounded px-2 py-1 font-semibold transition-colors",
                base === id ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              {t(label)}
            </button>
          ))}
        </div>
      )}
      {status !== LOAD_STATUS.ready && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-card p-6 text-center text-sm text-muted-foreground">
          <p>{status === LOAD_STATUS.loading ? t("smallMapLoading") : t("smallMapFailed")}</p>
          {status === LOAD_STATUS.failed && (
            <a
              href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=19/${lat}/${lng}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-primary underline"
            >
              {t("openInOpenStreetMap")} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

const baseChoices = [
  { id: "map", label: "viewMap" },
  { id: "aerial", label: "aerialPhoto" },
] as const satisfies readonly { id: BaseMap; label: string }[];

const views = [
  { id: "drawing", label: "viewDrawing", icon: PencilRuler },
  { id: "map", label: "viewMap", icon: MapIcon },
  { id: "street", label: "viewStreet", icon: Camera },
] as const satisfies readonly { id: JunctionViewMode; label: string; icon: typeof MapIcon }[];

const choice =
  "inline-flex min-w-0 items-center justify-center gap-1.5 rounded-md px-2 py-2 text-sm font-semibold transition-colors";

/** The drawing of a junction, with a switch to a map and to street view photos of the same spot. */
export function DrawingOrStreetView({
  lat,
  lng,
  radius = 46,
  name,
  mapOverlay,
  controls,
  children,
}: {
  lat: number;
  lng: number;
  /** the drawing's traffic lines, markings, letters and numbers, laid over the map when the two match */
  mapOverlay?: ReactNode;
  /** half the width of ground the drawing shows, in metres */
  radius?: number;
  name: string;
  controls?: ReactNode;
  children: ReactNode;
}) {
  const { t } = useI18n();
  const [view, setView] = useState<JunctionViewMode>(VIEW_MODE.drawing);
  const [seen, setSeen] = useState<ReadonlySet<JunctionViewMode>>(() => new Set());
  const show = (next: JunctionViewMode) => {
    setView(next);
    setSeen((prev) => new Set(prev).add(next));
  };
  return (
    <>
      <div
        role="group"
        aria-label={t("viewChoice")}
        className="mb-3 grid w-full grid-cols-3 gap-1 rounded-lg border bg-card p-1"
      >
        {views.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => show(id)}
            className={cn(
              choice,
              view === id ? "bg-primary text-primary-foreground" : "hover:bg-muted",
            )}
          >
            <Icon className="h-4 w-4" /> {t(label)}
          </button>
        ))}
      </div>
      {controls}
      <div className="overflow-hidden rounded-lg border">
        {/* the drawing stays in place underneath so its letters and hover state survive a look elsewhere */}
        <div hidden={view !== VIEW_MODE.drawing}>{children}</div>
        {/* loaded on first use, then kept: no second load, and the visitor's position is remembered */}
        {seen.has(VIEW_MODE.map) && (
          <div hidden={view !== VIEW_MODE.map}>
            <TopDownMap
              lat={lat}
              lng={lng}
              radius={radius}
              name={name}
              {...(mapOverlay ? { overlay: mapOverlay } : {})}
            />
          </div>
        )}
        {seen.has(VIEW_MODE.street) && (
          <div hidden={view !== VIEW_MODE.street}>
            <Panorama lat={lat} lng={lng} name={name} />
          </div>
        )}
      </div>
    </>
  );
}
