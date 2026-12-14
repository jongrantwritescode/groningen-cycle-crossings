/** geo - The earth measures that the map, the drawings and the route planner share. */

/** Metres in one degree of latitude, the figure that scripts/build_junctions.py uses. */
export const METRES_PER_DEGREE_LAT = 110_540;

/** Metres in one degree of longitude on the equator. */
export const METRES_PER_DEGREE_LNG_AT_EQUATOR = 111_320;

/** The latitude at which scripts/build_junctions.py measures longitude for all of Groningen. */
export const GRONINGEN_LAT = 53.2194;

/** Metres per pixel of a Web Mercator map (Google Maps) at zoom 0, on the equator. */
const MERCATOR_METRES_PER_PIXEL = 156_543.03392;

const DEGREES_PER_HALF_TURN = 180;

export function toRadians(degrees: number): number {
  return (degrees * Math.PI) / DEGREES_PER_HALF_TURN;
}

export function toDegrees(radians: number): number {
  return (radians * DEGREES_PER_HALF_TURN) / Math.PI;
}

/** Metres in one degree of longitude in Groningen, as scripts/build_junctions.py measures it. */
export const METRES_PER_DEGREE_LNG =
  METRES_PER_DEGREE_LNG_AT_EQUATOR * Math.cos(toRadians(GRONINGEN_LAT));

/** Metres that one pixel covers on a Google map at this latitude and zoom. */
export function metresPerPixel(lat: number, zoom: number): number {
  return (MERCATOR_METRES_PER_PIXEL * Math.cos(toRadians(lat))) / 2 ** zoom;
}
