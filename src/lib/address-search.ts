import type { AddressResult } from "./types/AddressResult";

export type { AddressResult } from "./types/AddressResult";

/** address-search - Looks up Groningen addresses in the public PDOK location server. */

/** The box that a found address must fall in: the city of Groningen and its surroundings. */
const GRONINGEN_BOUNDS = { south: 53, north: 53.5, west: 6, east: 7 };
/** Decimal places kept in a stored spot: about a metre. */
const SPOT_DECIMALS = 5;
const MAX_QUERY_LENGTH = 160;
const MAX_RESULTS = 5;

function inGroningen(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= GRONINGEN_BOUNDS.south &&
    lat <= GRONINGEN_BOUNDS.north &&
    lng >= GRONINGEN_BOUNDS.west &&
    lng <= GRONINGEN_BOUNDS.east
  );
}

/** One PDOK document as an address, or null when it lacks a field or lies outside Groningen. */
function parseAddress(doc: unknown): AddressResult | null {
  if (
    !doc ||
    typeof doc !== "object" ||
    !("id" in doc) ||
    !("weergavenaam" in doc) ||
    !("centroide_ll" in doc)
  )
    return null;
  if (
    typeof doc.id !== "string" ||
    typeof doc.weergavenaam !== "string" ||
    typeof doc.centroide_ll !== "string"
  )
    return null;
  const point = /^POINT\(\s*([\d.]+)\s+([\d.]+)\s*\)$/.exec(doc.centroide_ll);
  if (!point) return null;
  const lng = Number(point[1]);
  const lat = Number(point[2]);
  if (!inGroningen(lat, lng)) return null;
  return {
    id: doc.id,
    label: doc.weergavenaam,
    spot: `${lat.toFixed(SPOT_DECIMALS)},${lng.toFixed(SPOT_DECIMALS)}`,
  };
}

/** PDOK returns WGS84 as longitude latitude; our planner stores latitude,longitude. */
export function parseAddresses(data: unknown): AddressResult[] {
  if (!data || typeof data !== "object" || !("response" in data)) return [];
  const response = data.response;
  if (
    !response ||
    typeof response !== "object" ||
    !("docs" in response) ||
    !Array.isArray(response.docs)
  )
    return [];
  return response.docs.flatMap((doc: unknown) => {
    const address = parseAddress(doc);
    return address ? [address] : [];
  });
}

/** Explicit searches only: no requests while typing or on page load. */
export async function searchAddresses(
  query: string,
  signal: AbortSignal,
): Promise<AddressResult[]> {
  const params = new URLSearchParams({
    q: query.trim().slice(0, MAX_QUERY_LENGTH),
    fq: "type:adres AND woonplaatsnaam:Groningen",
    rows: String(MAX_RESULTS),
    fl: "id,weergavenaam,centroide_ll",
  });
  const response = await fetch(`https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?${params}`, {
    signal,
  });
  if (!response.ok)
    throw new Error(
      "Address search couldn't load. Try again, or choose a junction or a spot on the map.",
    );
  return parseAddresses(await response.json());
}
