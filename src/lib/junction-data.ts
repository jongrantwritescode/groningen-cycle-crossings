import { JUNCTION_KIND, MARK_TYPE, WAY_CLASS, WAY_KIND } from "./kinds";

import type { JunctionData } from "./types/JunctionData";
import type { JunctionKind } from "./types/JunctionKind";
import type { JunctionMark } from "./types/JunctionMark";
import type { JunctionSummary } from "./types/JunctionSummary";
import type { JunctionWay } from "./types/JunctionWay";
import type { MinorJunctionRow } from "./types/MinorJunctionRow";

/**
 * junction-data - Checks the shape of the generated junction files (the dot index, the smaller
 * junctions and each junction's layout) before the app reads them as typed data.
 */

/** id, name, kind, lat, lng */
const MINOR_ROW_LENGTH = 5;
const SET = 1;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOneOf<T extends string>(values: Record<string, T>, value: unknown): value is T {
  return Object.values(values).some((option) => option === value);
}

function isNumberArray(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((item) => typeof item === "number");
}

function isOptionalFlag(value: unknown): boolean {
  return value === undefined || value === SET;
}

export function isJunctionKind(value: unknown): value is JunctionKind {
  return isOneOf(JUNCTION_KIND, value);
}

export function isJunctionSummary(value: unknown): value is JunctionSummary {
  if (!isRecord(value)) return false;
  const { id, name, kind, lat, lng, f } = value;
  return (
    typeof id === "string" &&
    typeof name === "string" &&
    isJunctionKind(kind) &&
    typeof lat === "number" &&
    typeof lng === "number" &&
    (f === undefined || (Array.isArray(f) && f.every((item) => typeof item === "string")))
  );
}

export function isMinorJunctionRow(value: unknown): value is MinorJunctionRow {
  return (
    Array.isArray(value) &&
    value.length === MINOR_ROW_LENGTH &&
    typeof value[0] === "string" &&
    typeof value[1] === "string" &&
    isJunctionKind(value[2]) &&
    typeof value[3] === "number" &&
    typeof value[4] === "number"
  );
}

function isJunctionWay(value: unknown): value is JunctionWay {
  if (!isRecord(value)) return false;
  const flags = [value["o"], value["bl"], value["br"], value["fs"], value["ct"], value["rb"]];
  return (
    isOneOf(WAY_KIND, value["k"]) &&
    isOneOf(WAY_CLASS, value["c"]) &&
    (value["n"] === undefined || typeof value["n"] === "string") &&
    typeof value["w"] === "number" &&
    isNumberArray(value["p"]) &&
    flags.every(isOptionalFlag)
  );
}

function isJunctionMark(value: unknown): value is JunctionMark {
  if (!isRecord(value)) return false;
  const { t, x, y, a, w, h, on } = value;
  if (!isOneOf(MARK_TYPE, t) || typeof x !== "number" || typeof y !== "number") return false;
  if (t === MARK_TYPE.signal) return true;
  if (typeof a !== "number" || typeof w !== "number") return false;
  if (t === MARK_TYPE.zebra) return true;
  return (h === 0 || h === SET) && (on === WAY_KIND.road || on === WAY_KIND.cycle);
}

export function isJunctionData(value: unknown): value is JunctionData {
  if (!isRecord(value)) return false;
  const { id, name, kind, r, ways, marks } = value;
  return (
    typeof id === "string" &&
    typeof name === "string" &&
    isJunctionKind(kind) &&
    typeof r === "number" &&
    Array.isArray(ways) &&
    ways.every(isJunctionWay) &&
    Array.isArray(marks) &&
    marks.every(isJunctionMark)
  );
}
