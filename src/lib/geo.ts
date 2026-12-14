/** geo - The earth measures that the map, the drawings and the route planner share. */

/** Metres in one degree of latitude, the figure that scripts/build_junctions.py uses. */
export const METRES_PER_DEGREE_LAT = 110_540;

/** Metres in one degree of longitude on the equator. */
export const METRES_PER_DEGREE_LNG_AT_EQUATOR = 111_320;

/** The latitude at which scripts/build_junctions.py measures longitude for all of Groningen. */
export const GRONINGEN_LAT = 53.2194;

/** The longitude of the Martinitoren, which a map without pins centres on. */
const MARTINITOREN_LNG = 6.5683;

/** The centre of Groningen, at the Martinitoren. */
export const CITY_CENTRE: [lat: number, lng: number] = [GRONINGEN_LAT, MARTINITOREN_LNG];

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
