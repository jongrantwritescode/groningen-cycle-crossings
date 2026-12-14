import type { JunctionData, JunctionWay } from "./junctions";
import { partOrder, type PartId } from "./rules";

/** Turns the real layout of a junction (metres) into what gets drawn on a 600x600 square. */

export const SIZE = 600;
type Pt = readonly [number, number];

export type Stroke = {
  part: PartId;
  d: string;
  width: number;
  color: string;
  dash?: string;
  /** decoration such as a centre line: not a hover target */
  inert?: boolean;
  cap?: "butt";
};
export type FlowLine = { d: string; kind: "bike" | "car"; head: boolean };
export type CrossMark = {
  part: PartId;
  type: "teeth" | "stop" | "zebra" | "box";
  x: number;
  y: number;
  angle: number;
  from: number;
  to: number;
};
export type Label = { id: string; d: string; text: string };
/** Lettered, never numbered: numbers are reserved for the order of priority. */
export type Badge = { part: PartId; letter: string; x: number; y: number };
/** Where a priority number sits: 1 goes first. Only placed where the markings say who waits. */
export type OrderMark = { n: number; x: number; y: number };
/** A cartoon road user sitting on a flow line: the visitor's own bike ("you") or a car. */
export type Actor = { kind: "you" | "car"; x: number; y: number; rot: number; size: number };
export type SceneModel = {
  scale: number;
  order: OrderMark[];
  actors: Actor[];
  strokes: Stroke[];
  marks: CrossMark[];
  signals: Pt[];
  flows: FlowLine[];
  labels: Label[];
  badges: Badge[];
};

const colors = {
  mainroad: "var(--scene-asphalt)",
  street: "var(--scene-street)",
  bus: "var(--scene-bus)",
  bike: "var(--scene-bikepath)",
  foot: "var(--scene-pavement)",
  marking: "var(--scene-marking)",
};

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
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > 0.01) clean.push(p);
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

function roadPart(w: JunctionWay): PartId {
  if (w.k === "bus") return "bus";
  if (w.k === "cycle") return "cyclepath";
  if (w.k === "foot") return "footpath";
  if (w.k === "zebra") return "zebra";
  if (w.fs) return "fietsstraat";
  if (w.rb) return "roundabout";
  return w.c === "main" ? "mainroad" : "street";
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

/**
 * `spots` (metres from the centre, one list per place in a who-goes-first list) replace the
 * priority numbers worked out from the markings: a guided step places its own.
 */
export function buildScene(j: JunctionData, spots?: [number, number][][]): SceneModel {
  const s = SIZE / 2 / j.r;
  const px = (x: number, y: number): Pt => [SIZE / 2 + x * s, SIZE / 2 + y * s];
  const strokes: Stroke[] = [];
  const flows: FlowLine[] = [];
  const tracks: { pts: readonly Pt[]; kind: "bike" | "car" }[] = [];
  const crossings: { a: Pt; b: Pt; half: number }[] = [];
  const candidates = new Map<PartId, Pt[]>();
  const labelBest = new Map<string, { pts: Pt[]; len: number; half: number }>();

  const note = (part: PartId, pts: readonly Pt[]) => {
    const list = candidates.get(part) ?? [];
    let prev: Pt | undefined;
    for (const p of pts) {
      if (prev) list.push([(prev[0] + p[0]) / 2, (prev[1] + p[1]) / 2]);
      list.push(p);
      prev = p;
    }
    candidates.set(part, list);
  };
  const flow = (pts: readonly Pt[], kind: "bike" | "car") => {
    if (pts.length < 2) return;
    flows.push({ d: toPath(pts), kind, head: length(pts) >= 120 });
    tracks.push({ pts, kind });
  };

  for (const w of j.ways) {
    const pts: Pt[] = [];
    for (let i = 0; i + 1 < w.p.length; i += 2) pts.push(px(w.p[i] ?? 0, w.p[i + 1] ?? 0));
    if (pts.length < 2) continue;
    const part = roadPart(w);
    const width = w.w * s;
    const d = toPath(pts);
    const back = [...pts].reverse();
    note(part, pts);

    if (w.k === "foot") {
      strokes.push({ part, d, width, color: colors.foot });
      continue;
    }
    if (w.k === "zebra") {
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        if (a && b) crossings.push({ a, b, half: width / 2 });
      }
      strokes.push({
        part,
        d,
        width,
        color: colors.marking,
        dash: `${0.55 * s} ${0.55 * s}`,
        cap: "butt",
      });
      continue;
    }
    if (w.k === "cycle") {
      strokes.push({ part, d, width: Math.max(width, 1.8 * s), color: colors.bike });
      if (w.o) flow(pts, "bike");
      else {
        const side = Math.max(width / 4, 0.7 * s);
        flow(offset(pts, side), "bike");
        flow(offset(back, side), "bike");
      }
      continue;
    }

    // carriageways
    const color = w.fs
      ? colors.bike
      : w.k === "bus"
        ? colors.bus
        : colors[w.c === "main" ? "mainroad" : "street"];
    strokes.push({ part, d, width, color });
    if (!w.o && !w.fs && w.c === "main" && w.w >= 5.5) {
      strokes.push({
        part,
        d,
        width: 1.3,
        color: colors.marking,
        dash: "9 9",
        inert: true,
        cap: "butt",
      });
    }
    const laneOffset = width / 2 - 0.85 * s;
    const lane = (line: Pt[]) => {
      strokes.push({
        part: "bikelane",
        d: toPath(line),
        width: 1.5 * s,
        color: colors.bike,
        cap: "butt",
      });
      note("bikelane", line);
      flow(line, "bike");
    };
    if (w.br) lane(offset(pts, laneOffset));
    if (w.bl) lane(w.o ? offset(pts, -laneOffset) : offset(back, laneOffset));

    const kind = w.fs ? "bike" : "car";
    if (w.o) {
      flow(pts, kind);
      if (w.ct) {
        const against = offset(back, Math.max(width / 2 - 0.7 * s, 0));
        flow(against, "bike");
        note("contra", against);
      }
    } else {
      flow(offset(pts, width / 4), kind);
      flow(offset(back, width / 4), kind);
    }

    if (w.n && w.k === "road") {
      // label only the stretch that is fully on the drawing, so names aren't cut off
      let run: Pt[] = [];
      let visible: Pt[] = [];
      for (const p of [...pts, undefined]) {
        if (p && inView(p, 24)) run.push(p);
        else {
          if (length(run) > length(visible)) visible = run;
          run = [];
        }
      }
      const len = length(visible);
      const best = labelBest.get(w.n);
      if (len >= w.n.length * 8 + 30 && (!best || len > best.len)) {
        labelBest.set(w.n, { pts: visible, len, half: width / 2 });
      }
    }
  }
  strokes.sort(
    (a, b) =>
      drawRank[a.part] - drawRank[b.part] || Number(a.inert ?? false) - Number(b.inert ?? false),
  );

  const marks: CrossMark[] = [];
  const signals: Pt[] = [];
  for (const m of j.marks) {
    const p = px(m.x, m.y);
    if (!inView(p, 8)) continue;
    if (m.t === "signal") {
      signals.push(p);
      note("signals", [p]);
      continue;
    }
    const half = (m.w * s) / 2;
    const part: PartId = m.t === "box" ? "bikebox" : m.t;
    const twoWay = m.t !== "zebra" && m.h === 1;
    marks.push({
      part,
      type: m.t,
      x: p[0],
      y: p[1],
      angle: m.a,
      from: twoWay ? 0 : -half,
      to: half,
    });
    note(part, [p]);
  }

  // Keep the entire annotation circle clear of painted features, not just their centre.
  const clearPaint = (p: Pt, radius: number) => {
    const gap = radius + 4;
    for (const { a, b, half } of crossings) {
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const t = Math.max(
        0,
        Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)),
      );
      if (Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy) <= half + gap) return false;
    }
    for (const m of marks) {
      const a = (m.angle * Math.PI) / 180;
      const dx = p[0] - m.x;
      const dy = p[1] - m.y;
      const along = dx * Math.cos(a) + dy * Math.sin(a);
      const across = -dx * Math.sin(a) + dy * Math.cos(a);
      const start =
        m.type === "teeth"
          ? -Math.max(1.6 * s, 11)
          : m.type === "box"
            ? 0
            : -Math.max((m.type === "zebra" ? 1.5 : 0.3) * s, 2);
      const end = m.type === "box" ? Math.max(4.5 * s, 20) : m.type === "teeth" ? 0 : -start;
      const xGap = Math.max(start - along, 0, along - end);
      const yGap = Math.max(m.from - across, 0, across - m.to);
      if (Math.hypot(xGap, yGap) <= gap) return false;
    }
    return signals.every(([x, y]) => Math.hypot(p[0] - x, p[1] - y) > gap + 14);
  };
  // Reserve the text's centred run on its path, including its height and halo.
  const labelSpace: Pt[] = [];
  const labels: Label[] = [];
  for (const [text, { pts, half }] of [...labelBest.entries()]
    .sort((a, b) => b[1].len - a[1].len)
    .slice(0, 4)) {
    const first = pts[0];
    const last = pts[pts.length - 1];
    const ordered = !first || !last || last[0] >= first[0] ? pts : [...pts].reverse();
    for (const side of [-1, 1]) {
      let placed = false;
      for (const extra of [9, 27, 45, 63, 81]) {
        const line = offset(ordered, side * (half + extra));
        const run = samples(line, 6);
        const middle = length(line) / 2;
        const textPoints = run
          .filter((_, i) => Math.abs(3 + i * 6 - middle) <= text.length * 4 + 8)
          .map(({ p }) => p);
        if (
          !textPoints.length ||
          !textPoints.every(
            (p) =>
              inView(p, 12) &&
              clearPaint(p, 10) &&
              labelSpace.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > 22),
          )
        )
          continue;
        labels.push({ id: `street-label-${labels.length}`, d: toPath(line), text });
        labelSpace.push(...textPoints);
        placed = true;
        break;
      }
      if (placed) break;
    }
  }
  const clearAnnotation = (p: Pt, radius: number) =>
    clearPaint(p, radius) &&
    labelSpace.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > radius + 14);
  const besidePaint = (origin: Pt, radius: number, occupied: readonly Pt[]): Pt => {
    const free = (p: Pt) =>
      inView(p, radius + 4) &&
      clearAnnotation(p, radius) &&
      occupied.every(([x, y]) => Math.hypot(p[0] - x, p[1] - y) > radius * 2 + 8);
    if (free(origin)) return origin;
    for (let distance = 24; distance <= 240; distance += 12) {
      for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI) / 8;
        const p: Pt = [
          origin[0] + distance * Math.cos(angle),
          origin[1] + distance * Math.sin(angle),
        ];
        if (free(p)) return p;
      }
    }
    return origin;
  };

  // one lettered badge per kind of thing, spread out so they don't pile up
  const badges: Badge[] = [];
  const centre: Pt = [SIZE / 2, SIZE / 2];
  for (const part of partOrder) {
    const options = (candidates.get(part) ?? []).filter((p) => inView(p, 34));
    let best: Pt | undefined;
    let bestScore = -Infinity;
    for (const p of options) {
      let gap = 140;
      for (const b of badges) gap = Math.min(gap, Math.hypot(p[0] - b.x, p[1] - b.y));
      const score = gap - 0.2 * Math.hypot(p[0] - centre[0], p[1] - centre[1]);
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    if (!best) continue;
    let [x, y] = best;
    if (part === "teeth") {
      // Put the letter beyond an end of the row, never on its white triangles.
      const mark = marks.find((m) => m.type === "teeth" && Math.hypot(m.x - x, m.y - y) < 1);
      if (mark) {
        const angle = (mark.angle * Math.PI) / 180;
        const beside = [mark.to + 22, mark.from - 22]
          .map((across): Pt => [x - across * Math.sin(angle), y + across * Math.cos(angle)])
          .find((p) => inView(p, 16));
        if (beside) [x, y] = beside;
      }
    } else if (part === "stop" || part === "signals" || part === "bikebox") {
      // small markings: put the letter beside them, not on top
      const dx = x - centre[0];
      const dy = y - centre[1];
      const len = Math.hypot(dx, dy) || 1;
      x += (dx / len) * 22;
      y += (dy / len) * 22;
    }
    [x, y] = besidePaint(
      [x, y],
      13,
      badges.map((b): Pt => [b.x, b.y]),
    );
    badges.push({ part, letter: String.fromCharCode(65 + badges.length), x, y });
  }

  // Shark teeth and stop lines say who waits: 2 behind the row, 1 on what it gives way to.
  // The points of the teeth face against the direction the way runs, towards whoever waits.
  const order: OrderMark[] = [];
  if (spots) {
    spots.forEach((list, i) => {
      for (const [x, y] of list) {
        const p = px(x, y);
        order.push({ n: i + 1, x: p[0], y: p[1] });
      }
    });
  } else if (j.kind === "priority") {
    const clear = (p: Pt) =>
      inView(p, 16) && badges.every((b) => Math.hypot(b.x - p[0], b.y - p[1]) > 27);
    const far = (p: Pt, n: number, gap: number) =>
      order.every((o) => o.n !== n || Math.hypot(o.x - p[0], o.y - p[1]) > gap);
    const spots = marks
      .filter((m) => m.type === "teeth" || m.type === "stop")
      .sort(
        (a, b) =>
          Math.hypot(a.x - centre[0], a.y - centre[1]) -
          Math.hypot(b.x - centre[0], b.y - centre[1]),
      )
      .slice(0, 4)
      .map((m) => {
        const a = (m.angle * Math.PI) / 180;
        const mid = (m.from + m.to) / 2;
        // the first free spot along the way, stepping away from the row past any letter
        const at = (direction: 1 | -1) => {
          const options = [30, 46, 62].map((along): Pt => [
            m.x + direction * along * Math.cos(a) - mid * Math.sin(a),
            m.y + direction * along * Math.sin(a) + mid * Math.cos(a),
          ]);
          return options.find(clear) ?? options.find((p) => inView(p, 16));
        };
        return { waits: at(-1), goes: at(1) };
      });
    for (const { waits } of spots) {
      if (waits && far(waits, 2, 44)) order.push({ n: 2, x: waits[0], y: waits[1] });
    }
    for (const { goes } of spots) {
      // a spot that itself waits at another row keeps its 2
      if (goes && far(goes, 2, 36) && far(goes, 1, 70))
        order.push({ n: 1, x: goes[0], y: goes[1] });
    }
  }

  const placedOrder: Pt[] = [];
  for (const mark of order) {
    const p = besidePaint([mark.x, mark.y], 11, placedOrder);
    [mark.x, mark.y] = p;
    placedOrder.push(p);
  }

  // Cartoon road users, each on a real flow line and heading for the junction: the visitor's own
  // bike coming up from the bottom of the drawing where it can, and up to three cars.
  const actors: Actor[] = [];
  const riders = tracks
    .flatMap((t) => samples(t.pts).map((sample) => ({ ...sample, kind: t.kind })))
    .map((c) => ({ ...c, dist: Math.hypot(c.p[0] - centre[0], c.p[1] - centre[1]) }))
    .filter(
      (c) =>
        inView(c.p, 30) &&
        c.dist >= 75 &&
        c.dist <= 255 &&
        Math.cos(c.angle) * (centre[0] - c.p[0]) + Math.sin(c.angle) * (centre[1] - c.p[1]) >
          0.6 * c.dist,
    );
  const free = (p: Pt, gap: number, letterGap = 30) =>
    badges.every((b) => Math.hypot(b.x - p[0], b.y - p[1]) > letterGap) &&
    labelSpace.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > 30) &&
    // a bike box is small: nothing may park on top of it
    marks.every((m) => m.type !== "box" || Math.hypot(m.x - p[0], m.y - p[1]) > 44) &&
    order.every((o) => Math.hypot(o.x - p[0], o.y - p[1]) > 28) &&
    actors.every((a) => Math.hypot(a.x - p[0], a.y - p[1]) > gap);
  const rot = (angle: number) => (angle * 180) / Math.PI + 90;
  const bikes = riders.filter((c) => c.kind === "bike");
  const cars = riders.filter((c) => c.kind === "car");
  const you = (bikes.length > 0 ? bikes : cars)
    .map((c) => ({ c, score: c.p[1] - 0.5 * Math.abs(c.dist - 150) }))
    .sort((a, b) => b.score - a.score)
    .find(({ c }) => free(c.p, 0, 50))?.c; // room for its "You" label
  if (you) {
    actors.push({
      kind: "you",
      x: you.p[0],
      y: you.p[1],
      rot: rot(you.angle),
      size: Math.max(2.6 * s, 34) / 30,
    });
  }
  for (const c of cars.sort((a, b) => Math.abs(a.dist - 150) - Math.abs(b.dist - 150))) {
    if (actors.length >= (you ? 4 : 3)) break;
    if (!free(c.p, 100)) continue;
    actors.push({
      kind: "car",
      x: c.p[0],
      y: c.p[1],
      rot: rot(c.angle),
      size: Math.max(4.4 * s, 36) / 46,
    });
  }

  return { scale: s, order, actors, strokes, marks, signals, flows, labels, badges };
}
