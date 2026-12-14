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
    source: `${KADASTER} (PDOK)`,
  },
  aerial: {
    url: `${PDOK}/hwh/luchtfotorgb/wmts/v1_0/Actueel_ortho25/EPSG:3857/{z}/{x}/{y}.jpeg`,
    source: "Beeldmateriaal Nederland (PDOK)",
  },
} as const;

export type BaseMap = keyof typeof bases;

/** The highest zoom PDOK draws; Leaflet enlarges those pictures beyond it. */
const PDOK_MAX_ZOOM = 19;
export const MAX_ZOOM = 21;

/** The base map's pictures; its credit comes from addControls, in the visitor's language. */
export function baseMapLayer(L: LeafletModule, base: BaseMap): Leaflet.TileLayer {
  return L.tileLayer(bases[base].url, {
    minZoom: 6,
    maxNativeZoom: PDOK_MAX_ZOOM,
    maxZoom: MAX_ZOOM,
  });
}

/** The words a map shows, in the visitor's language. */
export type MapWords = {
  zoomIn: string;
  zoomOut: string;
  /** names the credit for each base map */
  map: string;
  aerial: string;
  bikeData: string;
};

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

/**
 * Zoom buttons and credits in the visitor's language: for the base map shown, and for what we draw
 * on top (the junctions and bike lanes come from OpenStreetMap). Returns a function that takes
 * them off again, for a change of language or base map.
 */
export function addControls(
  L: LeafletModule,
  map: Leaflet.Map,
  base: BaseMap,
  words: MapWords,
): () => void {
  map.attributionControl.setPrefix(
    '<a href="https://leafletjs.com" target="_blank" rel="noreferrer">Leaflet</a>',
  );
  const zoom = L.control
    .zoom({ position: "bottomright", zoomInTitle: words.zoomIn, zoomOutTitle: words.zoomOut })
    .addTo(map);
  const credits = [
    `${escapeHtml(words[base])} &copy; ${bases[base].source}`,
    `${escapeHtml(words.bikeData)} &copy; ${OSM}`,
  ];
  credits.forEach((credit) => map.attributionControl.addAttribution(credit));
  return () => {
    zoom.remove();
    credits.forEach((credit) => map.attributionControl.removeAttribution(credit));
  };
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
