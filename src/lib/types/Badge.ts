import type { PartId } from "./PartId";

/** Lettered, never numbered: numbers are reserved for the order of priority. */
export type Badge = { part: PartId; letter: string; x: number; y: number };
