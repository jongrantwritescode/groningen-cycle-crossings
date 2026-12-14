import type * as Leaflet from "leaflet";

export type LeafletModule = typeof Leaflet;

let leaflet: Promise<LeafletModule> | null = null;

/** Loads Leaflet once, in the browser only: it reads `window` as soon as it is imported. */
export function loadLeaflet(): Promise<LeafletModule> {
  leaflet ??= import("leaflet").then(
    (module) => (module as { default?: LeafletModule }).default ?? module,
  );
  return leaflet;
}

// PDOK serves the Dutch government's base map and aerial photos free, with no key.
// Addresses and zoom range as in PDOK's own map library (github.com/PDOK/nlmaps).
const PDOK = "https://service.pdok.nl";
const KADASTER = '<a href="https://www.kadaster.nl" target="_blank" rel="noreferrer">Kadaster</a>';
const OSM =
  '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors';

const bases = {
  /** BRT-Achtergrondkaart, the pastel style: soft enough for red bike lanes and coloured dots */
  map: {
    url: `${PDOK}/brt/achtergrondkaart/wmts/v2_0/pastel/EPSG:3857/{z}/{x}/{y}.png`,
    attribution: `Map &copy; ${KADASTER} (PDOK)`,
  },
  aerial: {
    url: `${PDOK}/hwh/luchtfotorgb/wmts/v1_0/Actueel_ortho25/EPSG:3857/{z}/{x}/{y}.jpeg`,
    attribution: "Aerial photo &copy; Beeldmateriaal Nederland (PDOK)",
  },
} as const;

export type BaseMap = keyof typeof bases;

/** The highest zoom PDOK draws; Leaflet enlarges those pictures beyond it. */
const PDOK_MAX_ZOOM = 19;
export const MAX_ZOOM = 21;

export function baseMapLayer(L: LeafletModule, base: BaseMap): Leaflet.TileLayer {
  return L.tileLayer(bases[base].url, {
    minZoom: 6,
    maxNativeZoom: PDOK_MAX_ZOOM,
    maxZoom: MAX_ZOOM,
    attribution: bases[base].attribution,
  });
}

/** Credit for what we draw on top: the junctions and bike lanes come from OpenStreetMap. */
export function creditOverlays(map: Leaflet.Map) {
  map.attributionControl.setPrefix(
    '<a href="https://leafletjs.com" target="_blank" rel="noreferrer">Leaflet</a>',
  );
  map.attributionControl.addAttribution(`Bike data &copy; ${OSM}`);
}

/** Ground metres covered by one screen pixel at this latitude and zoom (256-pixel tiles). */
export function metresPerPixel(lat: number, zoom: number): number {
  return (156_543.03392 * Math.cos((lat * Math.PI) / 180)) / 2 ** zoom;
}

/** The zoom at which `metres` of ground fill `pixels` of screen at this latitude. */
export function zoomToFit(lat: number, metres: number, pixels: number): number {
  return Math.log2((156_543.03392 * Math.cos((lat * Math.PI) / 180)) / (metres / pixels));
}

/** Tells Leaflet when its box changes size (a hidden pop-up view, a resized column). */
export function followSize(map: Leaflet.Map, el: HTMLElement): () => void {
  if (typeof ResizeObserver === "undefined") return () => {};
  const observer = new ResizeObserver(() => map.invalidateSize());
  observer.observe(el);
  return () => observer.disconnect();
}
