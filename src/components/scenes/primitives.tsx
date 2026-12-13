import { createContext, useContext, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { ScenePart } from "@/lib/lessons";

type SceneContextValue = {
  parts: ScenePart[];
  active: string | null;
  setActive: (id: string) => void;
};

export const SceneContext = createContext<SceneContextValue | null>(null);

/** A hoverable, focusable region of a drawing, tied to a part in the lesson data. */
export function Part({
  id,
  at,
  children,
}: {
  id: string;
  at: [number, number];
  children: ReactNode;
}) {
  const ctx = useContext(SceneContext);
  if (!ctx) return null;
  const index = ctx.parts.findIndex((p) => p.id === id);
  const part = ctx.parts[index];
  if (!part) return null;
  const isActive = ctx.active === id;
  const [x, y] = at;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={part.label}
      aria-pressed={isActive}
      className={cn("scene-part", isActive && "is-active")}
      onMouseEnter={() => ctx.setActive(id)}
      onFocus={() => ctx.setActive(id)}
      onClick={() => ctx.setActive(id)}
    >
      {children}
      <g className="scene-badge">
        <circle cx={x} cy={y} r={14} />
        <text x={x} y={y}>
          {String.fromCharCode(65 + index)}
        </text>
      </g>
    </g>
  );
}

export function SceneDefs() {
  return (
    <defs>
      <marker
        id="arrow-bike"
        viewBox="0 0 10 10"
        refX="5"
        refY="5"
        markerWidth="4"
        markerHeight="4"
        orient="auto"
      >
        <path d="M0 0L10 5L0 10z" fill="var(--scene-flow-bike)" />
      </marker>
      <marker
        id="arrow-car"
        viewBox="0 0 10 10"
        refX="5"
        refY="5"
        markerWidth="4"
        markerHeight="4"
        orient="auto"
      >
        <path d="M0 0L10 5L0 10z" fill="var(--scene-flow-car)" />
      </marker>
      <marker
        id="arrow-wait"
        viewBox="0 0 4 12"
        refX="2"
        refY="6"
        markerWidth="1.6"
        markerHeight="4.4"
        orient="auto"
      >
        <rect width="4" height="12" rx="1" fill="var(--scene-flow-wait)" />
      </marker>
    </defs>
  );
}

/** Direction of travel. "wait" is a dotted line ending in a bar: this road user holds back. */
export function Flow({ d, kind }: { d: string; kind: "bike" | "car" | "wait" }) {
  return <path d={d} className={`flow flow-${kind}`} markerEnd={`url(#arrow-${kind})`} />;
}

/** Apex points down (towards a driver coming from the bottom) before rotation. */
export function SharkTeeth({
  x,
  y,
  count,
  rot = 0,
}: {
  x: number;
  y: number;
  count: number;
  rot?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} fill="var(--scene-marking)">
      {Array.from({ length: count }, (_, i) => {
        const x0 = i * 15;
        return <polygon key={i} points={`${x0},0 ${x0 + 12},0 ${x0 + 6},14`} />;
      })}
    </g>
  );
}

/** Top view; rot 0 = heading up, clockwise positive. */
export function Bike({
  x,
  y,
  rot = 0,
  you = false,
}: {
  x: number;
  y: number;
  rot?: number;
  you?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <line y1={-15} y2={15} stroke="var(--scene-ink)" strokeWidth={4} strokeLinecap="round" />
      <line
        x1={-7}
        x2={7}
        y1={-9}
        y2={-9}
        stroke="var(--scene-ink)"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <circle
        cy={2}
        r={6.5}
        fill={you ? "var(--scene-you)" : "var(--scene-flow-bike)"}
        stroke="var(--scene-ink)"
        strokeWidth={2}
      />
    </g>
  );
}

export function Car({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect
        x={-12}
        y={-23}
        width={24}
        height={46}
        rx={7}
        fill="var(--scene-car)"
        stroke="var(--scene-ink)"
        strokeWidth={2}
      />
      <rect x={-8} y={-14} width={16} height={9} rx={2} fill="var(--scene-ink)" />
      <rect x={-8} y={10} width={16} height={6} rx={2} fill="var(--scene-ink)" opacity={0.6} />
    </g>
  );
}

export function Truck({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect
        x={-14}
        y={-20}
        width={28}
        height={70}
        rx={3}
        fill="var(--scene-pavement)"
        stroke="var(--scene-ink)"
        strokeWidth={2}
      />
      <rect
        x={-13}
        y={-46}
        width={26}
        height={24}
        rx={5}
        fill="var(--scene-car)"
        stroke="var(--scene-ink)"
        strokeWidth={2}
      />
      <rect x={-9} y={-42} width={18} height={7} rx={2} fill="var(--scene-ink)" />
    </g>
  );
}

export function Signal({
  x,
  y,
  state,
}: {
  x: number;
  y: number;
  state: "red" | "green";
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-9} y={-22} width={18} height={44} rx={5} fill="var(--scene-ink)" />
      <circle
        cy={-12}
        r={5}
        fill={state === "red" ? "var(--scene-sign-red)" : "var(--scene-light-off)"}
      />
      <circle r={5} fill="var(--scene-light-off)" />
      <circle
        cy={12}
        r={5}
        fill={state === "green" ? "var(--scene-light-green)" : "var(--scene-light-off)"}
      />
    </g>
  );
}

export function YieldSign({ x, y }: { x: number; y: number }) {
  return (
    <polygon
      points={`${x - 20},${y - 17} ${x + 20},${y - 17} ${x},${y + 18}`}
      fill="var(--scene-marking)"
      stroke="var(--scene-sign-red)"
      strokeWidth={6}
      strokeLinejoin="round"
    />
  );
}

export function PrioritySign({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(45)`}>
      <rect x={-17} y={-17} width={34} height={34} rx={3} fill="var(--scene-marking)" />
      <rect x={-11} y={-11} width={22} height={22} rx={1} fill="var(--scene-sign-yellow)" />
    </g>
  );
}

export function TextSign({
  x,
  y,
  lines,
  width,
  tone = "blue",
}: {
  x: number;
  y: number;
  lines: string[];
  width: number;
  tone?: "blue" | "white";
}) {
  const height = lines.length * 17 + 12;
  const blue = tone === "blue";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={5}
        fill={blue ? "var(--scene-sign-blue)" : "var(--scene-marking)"}
        stroke={blue ? "var(--scene-marking)" : "var(--scene-ink)"}
        strokeWidth={2}
      />
      {lines.map((line, i) => (
        <text
          key={line}
          y={-height / 2 + 19 + i * 17}
          textAnchor="middle"
          fontSize={13}
          fontWeight={700}
          fontFamily="var(--font-sans)"
          fill={blue ? "var(--scene-marking)" : "var(--scene-ink)"}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export const grass = "var(--scene-grass)";
export const asphalt = "var(--scene-asphalt)";
export const bikepath = "var(--scene-bikepath)";
export const pavement = "var(--scene-pavement)";
export const marking = "var(--scene-marking)";
