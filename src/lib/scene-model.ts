import { toDegrees, toRadians } from "./geo";
import { ACTOR_KIND, JUNCTION_KIND, MARK_TYPE, PART, WAY_CLASS, WAY_KIND } from "./kinds";
import { partOrder } from "./rules";

import type { JunctionData, JunctionWay } from "./junctions";
import type { PartId } from "./rules";
import type { ClearanceCheck } from "./types/ClearanceCheck";
import type { Crossing } from "./types/Crossing";
import type { LabelCandidate } from "./types/LabelCandidate";
import type { Pt } from "./types/Pt";
import type { SceneDraft } from "./types/SceneDraft";
import type { Track } from "./types/Track";
import type { FlowLine } from "./types/FlowLine";
import type { CrossMark } from "./types/CrossMark";
import type { Label } from "./types/Label";
import type { Badge } from "./types/Badge";
import type { OrderMark } from "./types/OrderMark";
import type { Actor } from "./types/Actor";
import type { SceneModel } from "./types/SceneModel";

export type { Stroke } from "./types/Stroke";
export type { FlowLine } from "./types/FlowLine";
export type { CrossMark } from "./types/CrossMark";
export type { Label } from "./types/Label";
export type { Badge } from "./types/Badge";
export type { OrderMark } from "./types/OrderMark";
export type { Actor } from "./types/Actor";
export type { SceneModel } from "./types/SceneModel";

/** Turns the real layout of a junction (metres) into what gets drawn on a 600x600 square. */
export const SIZE = 600;
const CENTRE: Pt = [SIZE / 2, SIZE / 2];
const colors = {
  mainroad: "var(--scene-asphalt)",
  street: "var(--scene-street)",
  bus: "var(--scene-bus)",
  bike: "var(--scene-bikepath)",
  foot: "var(--scene-pavement)",
  marking: "var(--scene-marking)",
};

const FLOW_KIND = {
  bike: "bike",
  car: "car",
} as const satisfies Record<FlowLine["kind"], FlowLine["kind"]>;

// Sizes in metres are multiplied by the drawing's scale; sizes in px are fixed on the drawing.

/** Points of a line closer together than this (px) count as one. */
const MIN_POINT_GAP_PX = 0.01;
/** Length of each white stripe of a zebra crossing, and of each gap between them. */
const ZEBRA_STRIPE_M = 0.55;
const MIN_CYCLE_PATH_WIDTH_M = 1.8;
/** A two-way way's flow lines run down the middle of each half: a quarter of its width off centre. */
const FLOW_OFFSET_DIVISOR = 4;
/** How far a two-way cycle path's flow lines sit at least from its centre. */
const MIN_CYCLE_FLOW_OFFSET_M = 0.7;
/** How far a contraflow bike line sits in from the edge of a one-way street. */
const CONTRA_FLOW_INSET_M = 0.7;
/** A main road at least this wide gets a dashed centre line. */
const CENTRE_LINE_MIN_ROAD_WIDTH_M = 5.5;
/** How far the middle of a painted bike lane sits in from the edge of the road. */
const BIKE_LANE_INSET_M = 0.85;
const BIKE_LANE_WIDTH_M = 1.5;

/** A street name needs a visible run of 8 px per letter plus this much room. */
const STREET_NAME_PADDING_PX = 30;
const STREET_NAME_PX_PER_LETTER = 8;
/** Room that a street name's run keeps from the edge of the drawing. */
const STREET_RUN_MARGIN_PX = 24;

/** Room that a circle keeps from painted markings. */
const PAINT_CLEARANCE_PX = 4;
/** Room that a circle keeps from a traffic light, beyond the usual clearance. */
const SIGNAL_CLEARANCE_PX = 14;
/** How far the white triangles of shark teeth reach back from their row. */
const TEETH_DEPTH_M = 1.6;
const MIN_TEETH_DEPTH_PX = 11;
/** How far a bike box reaches forward from its line. */
const BIKE_BOX_DEPTH_M = 4.5;
const MIN_BIKE_BOX_DEPTH_PX = 20;
/** Half the depth of a zebra crossing and of a stop line, along the way. */
const ZEBRA_HALF_DEPTH_M = 1.5;
const LINE_HALF_DEPTH_M = 0.3;
const MIN_LINE_HALF_DEPTH_PX = 2;

/** At most this many street names are written on a drawing, longest run first. */
const MAX_STREET_LABELS = 4;
/** A name sits beside its street: first this far off the kerb, then each step further out. */
const LABEL_FIRST_OFFSET_PX = 9;
const LABEL_OFFSET_STEP_PX = 18;
const LABEL_TRIES = 5;
const LABEL_OFFSETS_PX = Array.from(
  { length: LABEL_TRIES },
  (_, i) => LABEL_FIRST_OFFSET_PX + i * LABEL_OFFSET_STEP_PX,
);
/** The name's run is checked at points this far apart. */
const LABEL_SAMPLE_STEP_PX = 6;
/** Half the width of one letter, plus the halo either side of the whole name. */
const LABEL_HALF_LETTER_PX = 4;
const LABEL_HALO_PX = 8;
const LABEL_EDGE_MARGIN_PX = 12;
/** The room that a name's run keeps from a circle (the circle's own clearance check). */
const LABEL_PAINT_RADIUS_PX = 10;
/** Two names keep at least this far apart. */
const LABEL_GAP_PX = 22;
/** Room that a letter or number keeps from a street name. */
const LABEL_CLEARANCE_PX = 14;

/** Where an annotation is in the way, the search for a free spot steps outwards in rings. */
const SEARCH_FIRST_RING_PX = 24;
const SEARCH_LAST_RING_PX = 240;
const SEARCH_RING_STEP_PX = 12;
const SEARCH_DIRECTIONS = 16;
/** Room between two annotation circles, beyond their radii. */
const ANNOTATION_GAP_PX = 8;

const BADGE_RADIUS_PX = 13;
const BADGE_EDGE_MARGIN_PX = 34;
/** Badges spread out: a spot this far from every other badge is as good as any farther one. */
const BADGE_SPREAD_CAP_PX = 140;
/** How much a badge prefers spots near the centre, per px. */
const BADGE_CENTRE_PULL = 0.2;
/** How far a badge sits beside a small marking or past the end of a row of teeth. */
const BADGE_BESIDE_PX = 22;
const BADGE_BESIDE_MARGIN_PX = 16;
const FIRST_LETTER_CODE = "A".charCodeAt(0);

const ORDER_RADIUS_PX = 11;
const ORDER_EDGE_MARGIN_PX = 16;
/** Order numbers come from the rows of teeth and stop lines nearest the centre, at most this many. */
const MAX_PRIORITY_ROWS = 4;
/** Room that an order number keeps from a badge. */
const ORDER_BADGE_GAP_PX = 27;
/** An order number sits this far along the way from its row, then each step further. */
const ORDER_FIRST_STEP_PX = 30;
const ORDER_STEP_PX = 16;
const ORDER_TRIES = 3;
const ORDER_STEPS_PX = Array.from(
  { length: ORDER_TRIES },
  (_, i) => ORDER_FIRST_STEP_PX + i * ORDER_STEP_PX,
);
/** Two of the same order number keep at least this far apart. */
const SAME_WAITING_GAP_PX = 44;
const GOES_FROM_WAITING_GAP_PX = 36;
const SAME_GOING_GAP_PX = 70;
const GOES_FIRST = 1;
const WAITS = 2;

/** Road users stand on a flow line between these distances from the centre. */
const ACTOR_MIN_DISTANCE_PX = 75;
const ACTOR_MAX_DISTANCE_PX = 255;
const ACTOR_EDGE_MARGIN_PX = 30;
/** A road user must head for the junction: this share of its distance must close as it moves. */
const ACTOR_APPROACH_SHARE = 0.6;
/** Road users like to stand this far from the centre. */
const ACTOR_IDEAL_DISTANCE_PX = 150;
/** How much the visitor's bike gives up being low on the drawing to be near that distance. */
const YOU_DISTANCE_WEIGHT = 0.5;
/** Room that a road user keeps from letters (more for "you", which carries a label), names, bike boxes and numbers. */
const ACTOR_LABEL_GAP_PX = 30;
const YOU_LETTER_GAP_PX = 50;
const ACTOR_BOX_GAP_PX = 44;
const ACTOR_ORDER_GAP_PX = 28;
const CAR_GAP_PX = 100;
const MAX_CARS = 3;
/** A road-user icon is drawn pointing up, a quarter turn from the angle of travel. */
const ICON_TURN_DEG = 90;
/** The visitor's bike is drawn this long in metres (at least the px given), from an icon this many px long. */
const YOU_BIKE_LENGTH_M = 2.6;
const MIN_YOU_BIKE_PX = 34;
const BIKE_ICON_PX = 30;
const CAR_LENGTH_M = 4.4;
const MIN_CAR_PX = 36;
const CAR_ICON_PX = 46;

function toPath(pts: readonly Pt[]): string {
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
}

function length(pts: readonly Pt[]): number {
  let total = 0;
  let prev: Pt | undefined;
  for (const p of pts) {
    if (prev) total += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    prev = p;
  }
  return total;
}

/** Shifts a line sideways; positive = to the right of the direction of travel (y points down). */
export function offset(pts: readonly Pt[], dist: number): Pt[] {
  const clean: Pt[] = [];
  for (const p of pts) {
    const last = clean[clean.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > MIN_POINT_GAP_PX) clean.push(p);
  }
  const normal = (a: Pt, b: Pt): Pt => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    return [-dy / len, dx / len];
  };
  return clean.map((p, i) => {
    const prev = clean[i - 1];
    const next = clean[i + 1];
    const n1 = prev ? normal(prev, p) : undefined;
    const n2 = next ? normal(p, next) : undefined;
    const nx = (n1?.[0] ?? 0) + (n2?.[0] ?? 0);
    const ny = (n1?.[1] ?? 0) + (n2?.[1] ?? 0);
    const len = Math.hypot(nx, ny) || 1;
    return [p[0] + (nx / len) * dist, p[1] + (ny / len) * dist] as const;
  });
}

/** Points every `step` px along a line, each with the direction of travel there (radians). */
function samples(pts: readonly Pt[], step = 24): { p: Pt; angle: number }[] {
  const out: { p: Pt; angle: number }[] = [];
  let next = step / 2;
  let walked = 0;
  let prev: Pt | undefined;
  for (const p of pts) {
    if (prev) {
      const seg = Math.hypot(p[0] - prev[0], p[1] - prev[1]);
      const angle = Math.atan2(p[1] - prev[1], p[0] - prev[0]);
      while (seg > 0 && next <= walked + seg) {
        const t = (next - walked) / seg;
        out.push({ p: [prev[0] + (p[0] - prev[0]) * t, prev[1] + (p[1] - prev[1]) * t], angle });
        next += step;
      }
      walked += seg;
    }
    prev = p;
  }
  return out;
}

const inView = (p: Pt, margin = 0) =>
  p[0] >= margin && p[0] <= SIZE - margin && p[1] >= margin && p[1] <= SIZE - margin;

const distance = (a: Pt, x: number, y: number) => Math.hypot(a[0] - x, a[1] - y);

function roadPart(w: JunctionWay): PartId {
  if (w.k === WAY_KIND.bus) return "bus";
  if (w.k === WAY_KIND.cycle) return "cyclepath";
  if (w.k === WAY_KIND.foot) return "footpath";
  if (w.k === WAY_KIND.zebra) return "zebra";
  if (w.fs) return "fietsstraat";
  if (w.rb) return "roundabout";
  return w.c === WAY_CLASS.main ? "mainroad" : "street";
}

const drawRank: Record<PartId, number> = {
  footpath: 0,
  street: 1,
  bus: 2,
  mainroad: 3,
  roundabout: 4,
  fietsstraat: 5,
  bikelane: 6,
  cyclepath: 7,
  zebra: 8,
  contra: 9,
  teeth: 9,
  stop: 9,
  bikebox: 9,
  signals: 9,
};

function startDraft(j: JunctionData): SceneDraft {
  const scale = SIZE / 2 / j.r;
  return {
    scale,
    px: (x, y) => [SIZE / 2 + x * scale, SIZE / 2 + y * scale],
    strokes: [],
    flows: [],
    tracks: [],
    crossings: [],
    candidates: new Map(),
    labelBest: new Map(),
  };
}

/** Records the points along a line where the letter for its part could go. */
function note(draft: SceneDraft, part: PartId, pts: readonly Pt[]): void {
  const list = draft.candidates.get(part) ?? [];
  let prev: Pt | undefined;
  for (const p of pts) {
    if (prev) list.push([(prev[0] + p[0]) / 2, (prev[1] + p[1]) / 2]);
    list.push(p);
    prev = p;
  }
  draft.candidates.set(part, list);
}

function flow(draft: SceneDraft, pts: readonly Pt[], kind: FlowLine["kind"]): void {
  if (pts.length < 2) return;
  draft.flows.push({ d: toPath(pts), kind });
  draft.tracks.push({ pts, kind });
}

function drawWay(draft: SceneDraft, w: JunctionWay): void {
  const pts: Pt[] = [];
  for (let i = 0; i + 1 < w.p.length; i += 2) pts.push(draft.px(w.p[i] ?? 0, w.p[i + 1] ?? 0));
  if (pts.length < 2) return;
  const part = roadPart(w);
  note(draft, part, pts);

  if (w.k === WAY_KIND.foot) {
    draft.strokes.push({ part, d: toPath(pts), width: w.w * draft.scale, color: colors.foot });
  } else if (w.k === WAY_KIND.zebra) {
    drawZebra(draft, part, pts, w.w * draft.scale);
  } else if (w.k === WAY_KIND.cycle) {
    drawCyclePath(draft, w, part, pts);
  } else {
    drawCarriageway(draft, w, part, pts);
  }
}

function drawZebra(draft: SceneDraft, part: PartId, pts: Pt[], width: number): void {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    if (a && b) draft.crossings.push({ a, b, half: width / 2 });
  }
  const stripe = ZEBRA_STRIPE_M * draft.scale;
  draft.strokes.push({
    part,
    d: toPath(pts),
    width,
    color: colors.marking,
    dash: `${stripe} ${stripe}`,
    cap: "butt",
  });
}

function drawCyclePath(draft: SceneDraft, w: JunctionWay, part: PartId, pts: Pt[]): void {
  const s = draft.scale;
  const width = w.w * s;
  draft.strokes.push({
    part,
    d: toPath(pts),
    width: Math.max(width, MIN_CYCLE_PATH_WIDTH_M * s),
    color: colors.bike,
  });
  if (w.o) {
    flow(draft, pts, FLOW_KIND.bike);
    return;
  }
  const side = Math.max(width / FLOW_OFFSET_DIVISOR, MIN_CYCLE_FLOW_OFFSET_M * s);
  flow(draft, offset(pts, side), FLOW_KIND.bike);
  flow(draft, offset([...pts].reverse(), side), FLOW_KIND.bike);
}

function carriagewayColor(w: JunctionWay): string {
  if (w.fs) return colors.bike;
  if (w.k === WAY_KIND.bus) return colors.bus;
  return colors[w.c === WAY_CLASS.main ? "mainroad" : "street"];
}

function hasCentreLine(w: JunctionWay): boolean {
  return !w.o && !w.fs && w.c === WAY_CLASS.main && w.w >= CENTRE_LINE_MIN_ROAD_WIDTH_M;
}

function drawCarriageway(draft: SceneDraft, w: JunctionWay, part: PartId, pts: Pt[]): void {
  const width = w.w * draft.scale;
  const d = toPath(pts);
  const back = [...pts].reverse();
  draft.strokes.push({ part, d, width, color: carriagewayColor(w) });
  if (hasCentreLine(w)) {
    draft.strokes.push({
      part,
      d,
      width: 1.3,
      color: colors.marking,
      dash: "9 9",
      inert: true,
      cap: "butt",
    });
  }
  drawBikeLanes(draft, w, pts, back, width);
  drawCarriagewayFlows(draft, w, pts, back, width);
  if (w.n && w.k === WAY_KIND.road) noteStreetName(draft, w.n, pts, width);
}

function drawBikeLanes(
  draft: SceneDraft,
  w: JunctionWay,
  pts: Pt[],
  back: Pt[],
  width: number,
): void {
  const s = draft.scale;
  const laneOffset = width / 2 - BIKE_LANE_INSET_M * s;
  const lane = (line: Pt[]) => {
    draft.strokes.push({
      part: "bikelane",
      d: toPath(line),
      width: BIKE_LANE_WIDTH_M * s,
      color: colors.bike,
      cap: "butt",
    });
    note(draft, "bikelane", line);
    flow(draft, line, FLOW_KIND.bike);
  };
  if (w.br) lane(offset(pts, laneOffset));
  if (w.bl) lane(w.o ? offset(pts, -laneOffset) : offset(back, laneOffset));
}

function drawCarriagewayFlows(
  draft: SceneDraft,
  w: JunctionWay,
  pts: Pt[],
  back: Pt[],
  width: number,
): void {
  const kind = w.fs ? FLOW_KIND.bike : FLOW_KIND.car;
  if (!w.o) {
    flow(draft, offset(pts, width / FLOW_OFFSET_DIVISOR), kind);
    flow(draft, offset(back, width / FLOW_OFFSET_DIVISOR), kind);
    return;
  }
  flow(draft, pts, kind);
  if (w.ct) {
    const against = offset(back, Math.max(width / 2 - CONTRA_FLOW_INSET_M * draft.scale, 0));
    flow(draft, against, FLOW_KIND.bike);
    note(draft, "contra", against);
  }
}

/** Keeps the longest stretch of each street that is fully on the drawing, so names aren't cut off. */
function noteStreetName(draft: SceneDraft, name: string, pts: Pt[], width: number): void {
  let run: Pt[] = [];
  let visible: Pt[] = [];
  for (const p of [...pts, undefined]) {
    if (p && inView(p, STREET_RUN_MARGIN_PX)) run.push(p);
    else {
      if (length(run) > length(visible)) visible = run;
      run = [];
    }
  }
  const len = length(visible);
  const best = draft.labelBest.get(name);
  const needed = name.length * STREET_NAME_PX_PER_LETTER + STREET_NAME_PADDING_PX;
  if (len >= needed && (!best || len > best.len)) {
    draft.labelBest.set(name, { pts: visible, len, half: width / 2 });
  }
}

function collectMarks(draft: SceneDraft, j: JunctionData): { marks: CrossMark[]; signals: Pt[] } {
  const marks: CrossMark[] = [];
  const signals: Pt[] = [];
  for (const m of j.marks) {
    const p = draft.px(m.x, m.y);
    if (!inView(p, 8)) continue;
    if (m.t === MARK_TYPE.signal) {
      signals.push(p);
      note(draft, PART.signals, [p]);
      continue;
    }
    const half = (m.w * draft.scale) / 2;
    const part: PartId = m.t === MARK_TYPE.box ? PART.bikebox : m.t;
    const twoWay = m.t !== MARK_TYPE.zebra && m.h === 1;
    marks.push({
      part,
      type: m.t,
      x: p[0],
      y: p[1],
      angle: m.a,
      from: twoWay ? 0 : -half,
      to: half,
    });
    note(draft, part, [p]);
  }
  return { marks, signals };
}

/** How far a marking's paint reaches along its way, before (start) and after (end) its line. */
function markReach(m: CrossMark, s: number): { start: number; end: number } {
  if (m.type === MARK_TYPE.teeth) {
    return { start: -Math.max(TEETH_DEPTH_M * s, MIN_TEETH_DEPTH_PX), end: 0 };
  }
  if (m.type === MARK_TYPE.box) {
    return { start: 0, end: Math.max(BIKE_BOX_DEPTH_M * s, MIN_BIKE_BOX_DEPTH_PX) };
  }
  const halfDepth = m.type === MARK_TYPE.zebra ? ZEBRA_HALF_DEPTH_M : LINE_HALF_DEPTH_M;
  const start = -Math.max(halfDepth * s, MIN_LINE_HALF_DEPTH_PX);
  return { start, end: -start };
}

function nearCrossing({ a, b, half }: Crossing, p: Pt, gap: number): boolean {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const t = Math.max(
    0,
    Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)),
  );
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy) <= half + gap;
}

function nearMark(m: CrossMark, p: Pt, gap: number, s: number): boolean {
  const a = toRadians(m.angle);
  const dx = p[0] - m.x;
  const dy = p[1] - m.y;
  const along = dx * Math.cos(a) + dy * Math.sin(a);
  const across = -dx * Math.sin(a) + dy * Math.cos(a);
  const { start, end } = markReach(m, s);
  const xGap = Math.max(start - along, 0, along - end);
  const yGap = Math.max(m.from - across, 0, across - m.to);
  return Math.hypot(xGap, yGap) <= gap;
}

/** Keeps the entire annotation circle clear of painted features, not just their centre. */
function paintCheck(
  s: number,
  crossings: readonly Crossing[],
  marks: readonly CrossMark[],
  signals: readonly Pt[],
): ClearanceCheck {
  return (p, radius) => {
    const gap = radius + PAINT_CLEARANCE_PX;
    if (crossings.some((c) => nearCrossing(c, p, gap))) return false;
    if (marks.some((m) => nearMark(m, p, gap, s))) return false;
    return signals.every(([x, y]) => distance(p, x, y) > gap + SIGNAL_CLEARANCE_PX);
  };
}

/** The points that a name would cover on this line, or none if any of them is not free. */
function freeTextPoints(
  line: Pt[],
  text: string,
  clearPaint: ClearanceCheck,
  labelSpace: readonly Pt[],
): Pt[] {
  const middle = length(line) / 2;
  const reach = text.length * LABEL_HALF_LETTER_PX + LABEL_HALO_PX;
  const textPoints = samples(line, LABEL_SAMPLE_STEP_PX)
    .filter(
      (_, i) => Math.abs(LABEL_SAMPLE_STEP_PX / 2 + i * LABEL_SAMPLE_STEP_PX - middle) <= reach,
    )
    .map(({ p }) => p);
  const free = textPoints.every(
    (p) =>
      inView(p, LABEL_EDGE_MARGIN_PX) &&
      clearPaint(p, LABEL_PAINT_RADIUS_PX) &&
      labelSpace.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > LABEL_GAP_PX),
  );
  return free ? textPoints : [];
}

/** Writes the longest street names beside their streets, reserving the room each one takes. */
function placeLabels(
  labelBest: ReadonlyMap<string, LabelCandidate>,
  clearPaint: ClearanceCheck,
): { labels: Label[]; labelSpace: Pt[] } {
  const labelSpace: Pt[] = [];
  const labels: Label[] = [];
  const longest = [...labelBest.entries()]
    .sort((a, b) => b[1].len - a[1].len)
    .slice(0, MAX_STREET_LABELS);
  for (const [text, { pts, half }] of longest) {
    const first = pts[0];
    const last = pts[pts.length - 1];
    const ordered = !first || !last || last[0] >= first[0] ? pts : [...pts].reverse();
    placing: for (const side of [-1, 1]) {
      for (const extra of LABEL_OFFSETS_PX) {
        const line = offset(ordered, side * (half + extra));
        const textPoints = freeTextPoints(line, text, clearPaint, labelSpace);
        if (!textPoints.length) continue;
        labels.push({ id: `street-label-${labels.length}`, d: toPath(line), text });
        labelSpace.push(...textPoints);
        break placing;
      }
    }
  }
  return { labels, labelSpace };
}

/** The spot nearest `origin`, searching outwards in rings, where a circle is clear of everything. */
function besidePaint(
  origin: Pt,
  radius: number,
  occupied: readonly Pt[],
  clearAnnotation: ClearanceCheck,
): Pt {
  const free = (p: Pt) =>
    inView(p, radius + PAINT_CLEARANCE_PX) &&
    clearAnnotation(p, radius) &&
    occupied.every(([x, y]) => distance(p, x, y) > radius * 2 + ANNOTATION_GAP_PX);
  if (free(origin)) return origin;
  for (let ring = SEARCH_FIRST_RING_PX; ring <= SEARCH_LAST_RING_PX; ring += SEARCH_RING_STEP_PX) {
    for (let i = 0; i < SEARCH_DIRECTIONS; i++) {
      const angle = (i * Math.PI) / (SEARCH_DIRECTIONS / 2);
      const p: Pt = [origin[0] + ring * Math.cos(angle), origin[1] + ring * Math.sin(angle)];
      if (free(p)) return p;
    }
  }
  return origin;
}

/** The candidate spot that is farthest from the badges placed so far, with a pull to the centre. */
function spreadSpot(options: readonly Pt[], badges: readonly Badge[]): Pt | undefined {
  let best: Pt | undefined;
  let bestScore = -Infinity;
  for (const p of options) {
    let gap = BADGE_SPREAD_CAP_PX;
    for (const b of badges) gap = Math.min(gap, distance(p, b.x, b.y));
    const score = gap - BADGE_CENTRE_PULL * distance(p, CENTRE[0], CENTRE[1]);
    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return best;
}

/** Moves a letter off what it names: past an end of a row of teeth, or beside a small marking. */
function nudgeBadge(part: PartId, at: Pt, marks: readonly CrossMark[]): Pt {
  const [x, y] = at;
  if (part === PART.teeth) {
    // Put the letter beyond an end of the row, never on its white triangles.
    const mark = marks.find((m) => m.type === MARK_TYPE.teeth && distance(at, m.x, m.y) < 1);
    if (!mark) return at;
    const angle = toRadians(mark.angle);
    const beside = [mark.to + BADGE_BESIDE_PX, mark.from - BADGE_BESIDE_PX]
      .map((across): Pt => [x - across * Math.sin(angle), y + across * Math.cos(angle)])
      .find((p) => inView(p, BADGE_BESIDE_MARGIN_PX));
    return beside ?? at;
  }
  if (part === PART.stop || part === PART.signals || part === PART.bikebox) {
    // small markings: put the letter beside them, not on top
    const dx = x - CENTRE[0];
    const dy = y - CENTRE[1];
    const len = Math.hypot(dx, dy) || 1;
    return [x + (dx / len) * BADGE_BESIDE_PX, y + (dy / len) * BADGE_BESIDE_PX];
  }
  return at;
}

/** One lettered badge per kind of thing, spread out so they don't pile up. */
function placeBadges(
  candidates: ReadonlyMap<PartId, Pt[]>,
  marks: readonly CrossMark[],
  clearAnnotation: ClearanceCheck,
): Badge[] {
  const badges: Badge[] = [];
  for (const part of partOrder) {
    const options = (candidates.get(part) ?? []).filter((p) => inView(p, BADGE_EDGE_MARGIN_PX));
    const best = spreadSpot(options, badges);
    if (!best) continue;
    const [x, y] = besidePaint(
      nudgeBadge(part, best, marks),
      BADGE_RADIUS_PX,
      badges.map((b): Pt => [b.x, b.y]),
      clearAnnotation,
    );
    badges.push({ part, letter: String.fromCharCode(FIRST_LETTER_CODE + badges.length), x, y });
  }
  return badges;
}

/** A guided step's own spots, numbered by their place in its who-goes-first list. */
function spotOrder(spots: [number, number][][], px: SceneDraft["px"]): OrderMark[] {
  const order: OrderMark[] = [];
  spots.forEach((list, i) => {
    for (const [x, y] of list) {
      const p = px(x, y);
      order.push({ n: i + 1, x: p[0], y: p[1] });
    }
  });
  return order;
}

/**
 * Shark teeth and stop lines say who waits: 2 behind the row, 1 on what it gives way to.
 * The points of the teeth face against the direction the way runs, towards whoever waits.
 */
function priorityOrder(marks: readonly CrossMark[], badges: readonly Badge[]): OrderMark[] {
  const order: OrderMark[] = [];
  const clear = (p: Pt) =>
    inView(p, ORDER_EDGE_MARGIN_PX) &&
    badges.every((b) => Math.hypot(b.x - p[0], b.y - p[1]) > ORDER_BADGE_GAP_PX);
  const far = (p: Pt, n: number, gap: number) =>
    order.every((o) => o.n !== n || Math.hypot(o.x - p[0], o.y - p[1]) > gap);
  const rows = marks
    .filter((m) => m.type === MARK_TYPE.teeth || m.type === MARK_TYPE.stop)
    .sort((a, b) => distance(CENTRE, a.x, a.y) - distance(CENTRE, b.x, b.y))
    .slice(0, MAX_PRIORITY_ROWS)
    .map((m) => {
      const a = toRadians(m.angle);
      const mid = (m.from + m.to) / 2;
      // the first free spot along the way, stepping away from the row past any letter
      const at = (direction: 1 | -1) => {
        const options = ORDER_STEPS_PX.map((along): Pt => [
          m.x + direction * along * Math.cos(a) - mid * Math.sin(a),
          m.y + direction * along * Math.sin(a) + mid * Math.cos(a),
        ]);
        return options.find(clear) ?? options.find((p) => inView(p, ORDER_EDGE_MARGIN_PX));
      };
      return { waits: at(-1), goes: at(1) };
    });
  for (const { waits } of rows) {
    if (waits && far(waits, WAITS, SAME_WAITING_GAP_PX)) {
      order.push({ n: WAITS, x: waits[0], y: waits[1] });
    }
  }
  for (const { goes } of rows) {
    // a spot that itself waits at another row keeps its 2
    if (
      goes &&
      far(goes, WAITS, GOES_FROM_WAITING_GAP_PX) &&
      far(goes, GOES_FIRST, SAME_GOING_GAP_PX)
    )
      order.push({ n: GOES_FIRST, x: goes[0], y: goes[1] });
  }
  return order;
}

/** Moves each order number to a free spot, in turn, so no two overlap. */
function placeOrderMarks(order: OrderMark[], clearAnnotation: ClearanceCheck): void {
  const placedOrder: Pt[] = [];
  for (const mark of order) {
    const p = besidePaint([mark.x, mark.y], ORDER_RADIUS_PX, placedOrder, clearAnnotation);
    [mark.x, mark.y] = p;
    placedOrder.push(p);
  }
}

/**
 * Cartoon road users, each on a real flow line and heading for the junction: the visitor's own
 * bike coming up from the bottom of the drawing where it can, and up to three cars.
 */
function placeActors(
  tracks: readonly Track[],
  s: number,
  taken: {
    badges: readonly Badge[];
    labelSpace: readonly Pt[];
    marks: readonly CrossMark[];
    order: readonly OrderMark[];
  },
): Actor[] {
  const actors: Actor[] = [];
  const riders = tracks
    .flatMap((t) => samples(t.pts).map((sample) => ({ ...sample, kind: t.kind })))
    .map((c) => ({ ...c, dist: distance(c.p, CENTRE[0], CENTRE[1]) }))
    .filter(
      (c) =>
        inView(c.p, ACTOR_EDGE_MARGIN_PX) &&
        c.dist >= ACTOR_MIN_DISTANCE_PX &&
        c.dist <= ACTOR_MAX_DISTANCE_PX &&
        Math.cos(c.angle) * (CENTRE[0] - c.p[0]) + Math.sin(c.angle) * (CENTRE[1] - c.p[1]) >
          ACTOR_APPROACH_SHARE * c.dist,
    );
  const free = (p: Pt, gap: number, letterGap = ACTOR_LABEL_GAP_PX) =>
    taken.badges.every((b) => Math.hypot(b.x - p[0], b.y - p[1]) > letterGap) &&
    taken.labelSpace.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > ACTOR_LABEL_GAP_PX) &&
    // a bike box is small: nothing may park on top of it
    taken.marks.every(
      (m) => m.type !== MARK_TYPE.box || Math.hypot(m.x - p[0], m.y - p[1]) > ACTOR_BOX_GAP_PX,
    ) &&
    taken.order.every((o) => Math.hypot(o.x - p[0], o.y - p[1]) > ACTOR_ORDER_GAP_PX) &&
    actors.every((a) => Math.hypot(a.x - p[0], a.y - p[1]) > gap);
  const rot = (angle: number) => toDegrees(angle) + ICON_TURN_DEG;
  const fromIdeal = (dist: number) => Math.abs(dist - ACTOR_IDEAL_DISTANCE_PX);
  const bikes = riders.filter((c) => c.kind === FLOW_KIND.bike);
  const cars = riders.filter((c) => c.kind === FLOW_KIND.car);
  const you = (bikes.length > 0 ? bikes : cars)
    .map((c) => ({ c, score: c.p[1] - YOU_DISTANCE_WEIGHT * fromIdeal(c.dist) }))
    .sort((a, b) => b.score - a.score)
    .find(({ c }) => free(c.p, 0, YOU_LETTER_GAP_PX))?.c; // room for its "You" label
  if (you) {
    actors.push({
      kind: ACTOR_KIND.you,
      x: you.p[0],
      y: you.p[1],
      rot: rot(you.angle),
      size: Math.max(YOU_BIKE_LENGTH_M * s, MIN_YOU_BIKE_PX) / BIKE_ICON_PX,
    });
  }
  const maxActors = you ? MAX_CARS + 1 : MAX_CARS;
  for (const c of cars.sort((a, b) => fromIdeal(a.dist) - fromIdeal(b.dist))) {
    if (actors.length >= maxActors) break;
    if (!free(c.p, CAR_GAP_PX)) continue;
    actors.push({
      kind: ACTOR_KIND.car,
      x: c.p[0],
      y: c.p[1],
      rot: rot(c.angle),
      size: Math.max(CAR_LENGTH_M * s, MIN_CAR_PX) / CAR_ICON_PX,
    });
  }
  return actors;
}

/**
 * `spots` (metres from the centre, one list per place in a who-goes-first list) replace the
 * priority numbers worked out from the markings: a guided step places its own.
 */
export function buildScene(j: JunctionData, spots?: [number, number][][]): SceneModel {
  const draft = startDraft(j);
  for (const w of j.ways) drawWay(draft, w);
  const { scale: s, strokes, flows } = draft;
  strokes.sort(
    (a, b) =>
      drawRank[a.part] - drawRank[b.part] || Number(a.inert ?? false) - Number(b.inert ?? false),
  );

  const { marks, signals } = collectMarks(draft, j);
  const clearPaint = paintCheck(s, draft.crossings, marks, signals);
  // Reserve the text's centred run on its path, including its height and halo.
  const { labels, labelSpace } = placeLabels(draft.labelBest, clearPaint);
  const clearAnnotation: ClearanceCheck = (p, radius) =>
    clearPaint(p, radius) &&
    labelSpace.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > radius + LABEL_CLEARANCE_PX);

  const badges = placeBadges(draft.candidates, marks, clearAnnotation);
  let order: OrderMark[] = [];
  if (spots) order = spotOrder(spots, draft.px);
  else if (j.kind === JUNCTION_KIND.priority) order = priorityOrder(marks, badges);
  placeOrderMarks(order, clearAnnotation);

  const actors = placeActors(draft.tracks, s, { badges, labelSpace, marks, order });
  return { scale: s, order, actors, strokes, marks, signals, flows, labels, badges };
}
