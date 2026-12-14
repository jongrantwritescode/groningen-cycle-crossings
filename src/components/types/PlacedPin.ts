import type * as Leaflet from "leaflet";

import type { MapPin } from "./MapPin";

/** A pin on the map, with the Leaflet layer that draws it. */
export type PlacedPin = { pin: MapPin; layer: Leaflet.Marker | Leaflet.CircleMarker };
