import type { AddressResult } from "./types/AddressResult";

export type { AddressResult } from "./types/AddressResult";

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
    if (
      !doc ||
      typeof doc !== "object" ||
      !("id" in doc) ||
      !("weergavenaam" in doc) ||
      !("centroide_ll" in doc)
    )
      return [];
    if (
      typeof doc.id !== "string" ||
      typeof doc.weergavenaam !== "string" ||
      typeof doc.centroide_ll !== "string"
    )
      return [];
    const point = /^POINT\(\s*([\d.]+)\s+([\d.]+)\s*\)$/.exec(doc.centroide_ll);
    if (!point) return [];
    const lng = Number(point[1]);
    const lat = Number(point[2]);
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < 53 ||
      lat > 53.5 ||
      lng < 6 ||
      lng > 7
    )
      return [];
    return [{ id: doc.id, label: doc.weergavenaam, spot: `${lat.toFixed(5)},${lng.toFixed(5)}` }];
  });
}

/** Explicit searches only: no requests while typing or on page load. */
export async function searchAddresses(
  query: string,
  signal: AbortSignal,
): Promise<AddressResult[]> {
  const params = new URLSearchParams({
    q: query.trim().slice(0, 160),
    fq: "type:adres AND woonplaatsnaam:Groningen",
    rows: "5",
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
