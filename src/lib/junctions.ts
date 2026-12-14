import { METRES_PER_DEGREE_LNG_AT_EQUATOR, toRadians } from "./geo";
import rawIndex from "./junction-index.json";
import { isJunctionData, isJunctionSummary, isMinorJunctionRow } from "./junction-data";

import type { JunctionSummary } from "./types/JunctionSummary";
import type { JunctionData } from "./types/JunctionData";
import type { Gallery } from "./types/Gallery";

export type { JunctionKind } from "./types/JunctionKind";
export type { JunctionSummary } from "./types/JunctionSummary";
export type { WayKind } from "./types/WayKind";
export type { JunctionWay } from "./types/JunctionWay";
export type { JunctionMark } from "./types/JunctionMark";
export type { JunctionData } from "./types/JunctionData";
export type { Gallery } from "./types/Gallery";

/** junctions - The junctions on the map, the "See more" galleries, and loading a junction's drawing data. */

/** The dotted junctions; scripts/build_junctions.py writes the index, so every row should pass. */
const indexRows: unknown[] = rawIndex;
export const junctions: JunctionSummary[] = indexRows.filter(isJunctionSummary);

function gallery(
  id: string,
  title: string,
  description: string,
  ids: string[],
  levels: string[] = [],
): Gallery {
  const items = ids.flatMap((id, i) => {
    const junction = junctions.find((j) => j.id === id);
    const level = levels[i];
    return junction ? [level ? { junction, level } : { junction }] : [];
  });
  return { id, title, description, items };
}

/** "See more" on the learning tab itself. */
export const mainGallery = gallery(
  "main",
  "Six real junctions, from easy to hard",
  "Real places in Groningen, each a little busier than the one before. Pick a picture to open its drawing.",
  [
    "meerstadlaan-and-driebondsweg",
    "granpre-moli-reweg-and-cuypersweg",
    "olgerweg-and-kieler-bocht",
    "paterswoldseweg-and-parkweg",
    "van-iddekingeweg-and-vondellaan",
    "europaweg-and-griffeweg",
  ],
  ["Gentle start", "Easy", "Medium", "Busy", "Hard", "Hardest"],
);

const pick = "Pick a picture to open its drawing.";

/** "See more" inside each of the six steps, keyed by lesson id: real examples of that step's rule. */
export const lessonGalleries: Record<string, Gallery> = {
  sharkteeth: gallery(
    "sharkteeth",
    "Six junctions with shark teeth",
    `Real places in Groningen where the white triangles tell someone to wait, from one row of teeth to many. ${pick}`,
    [
      "pop-dijkemaweg-and-akeleiweg",
      "duinkerkenstraat-and-helperpark",
      "granpre-moli-reweg-and-cuypersweg",
      "bornholmstraat-and-gotenburgweg",
      "olgerweg-and-kieler-bocht",
      "eendrachtskade-and-hoendiepskade",
    ],
  ),
  roundabout: gallery(
    "roundabout",
    "Six roundabouts",
    `Real roundabouts in Groningen, from a plain ring to ones with bike paths and crossings all around. ${pick}`,
    [
      "stettinweg",
      "h-w-mesdagplein-and-h-w-mesdagstraat",
      "gotenburgweg-and-kieler-bocht",
      "laan-corpus-den-hoorn-and-stadsparkweg",
      "van-iddekingeweg-and-vondellaan",
      "van-swietenlaan-and-laan-corpus-den-hoorn",
    ],
  ),
  equal: gallery(
    "equal",
    "Six junctions without teeth or lights",
    `Real places in Groningen with no shark teeth, stop lines or traffic lights in the map data. Signs aren't recorded, so check for them on the street. ${pick}`,
    [
      "meerstadlaan-and-driebondsweg",
      "diamantlaan-and-dolomietstraat",
      "osloweg-and-bornholmstraat",
      "boumaboulevard-and-eelkemastraat",
      "paterswoldseweg-and-flemingstraat",
      "bloemsingel-and-oostersingel",
    ],
  ),
  allgreen: gallery(
    "allgreen",
    "Six traffic-light junctions",
    `Real junctions with lights in Groningen. The map data doesn't record which ones give all cyclists green at once — look for the sign on the street. ${pick}`,
    [
      "verlengde-hereweg-and-van-iddekingeweg",
      "paterswoldseweg-and-peizerweg",
      "hereweg-and-waterloolaan",
      "zonnelaan-and-eikenlaan",
      "damsterdiep-and-petrus-campersingel",
      "paterswoldseweg-and-laan-van-de-vrijheid",
    ],
  ),
  fietsstraat: gallery(
    "fietsstraat",
    "Six junctions on bicycle streets",
    `Real places in Groningen where a bicycle street meets other streets. ${pick}`,
    [
      "bessemoerstraat-and-fruitstraat",
      "kerklaan-and-kolfstraat",
      "helperzoom-and-groenendaal",
      "kerklaan-and-stadhouderslaan",
      "rummerinkhof-and-ossewei",
      "helperzoom-and-helperweg",
    ],
  ),
  bikebox: gallery(
    "bikebox",
    "Six traffic lights for bikes to wait at",
    `The first four have a bike box in the map data, drawn in red in front of the cars. The last two are lights with bike lanes where no box is recorded — check on the street. ${pick}`,
    [
      "westersingel-and-verlengde-visserstraat",
      "turfsingel-and-ebbingebrug",
      "spilsluizen-and-ebbingebrug",
      "van-ketwich-verschuurlaan-and-vondellaan",
      "friesestraatweg-and-kraneweg",
      "paterswoldseweg-and-parkweg",
    ],
  ),
};

export async function fetchJunction(id: string): Promise<JunctionData> {
  const response = await fetch(`/junctions/${encodeURIComponent(id)}.json`);
  if (!response.ok) throw new Error(`Junction ${id} could not be loaded (${response.status})`);
  const data: unknown = await response.json();
  if (!isJunctionData(data)) throw new Error(`Junction ${id} is not in the expected shape`);
  return data;
}

/** Smaller junctions: drawn like the others and opened by clicking the map, but without a dot. */
export async function fetchMinorJunctions(): Promise<JunctionSummary[]> {
  const response = await fetch("/junctions-minor.json");
  if (!response.ok) throw new Error(`Smaller junctions could not be loaded (${response.status})`);
  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) throw new Error("Smaller junctions are not in the expected shape");
  return rows
    .filter(isMinorJunctionRow)
    .map(([id, name, kind, lat, lng]) => ({ id, name, kind, lat, lng }));
}

/** One round figure for both directions: close enough to pick the nearest junction. */
const METRES_PER_DEGREE = METRES_PER_DEGREE_LNG_AT_EQUATOR;

/** The junction closest to a clicked spot, or null when none lies within `maxMetres`. */
export function nearestJunction(
  list: readonly JunctionSummary[],
  lat: number,
  lng: number,
  maxMetres: number,
): JunctionSummary | null {
  const east = Math.cos(toRadians(lat)) * METRES_PER_DEGREE;
  let best: JunctionSummary | null = null;
  let bestDistance = maxMetres;
  for (const junction of list) {
    const distance = Math.hypot(
      (junction.lat - lat) * METRES_PER_DEGREE,
      (junction.lng - lng) * east,
    );
    if (distance <= bestDistance) {
      best = junction;
      bestDistance = distance;
    }
  }
  return best;
}
