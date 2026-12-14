import type { ReactNode } from "react";

/**
 * LessonSketch - The hand-drawn example sketch on a step's explainer card: a close-up of a made-up
 * junction that shows only the thing being taught. It never stands for a real junction; the
 * drawings of real junctions are generated from street data (see JunctionScene).
 */

/* eslint-disable no-magic-numbers -- coordinates of a hand-drawn 300x300 sketch; a name per number would say nothing */

const ink = "var(--scene-ink)";
const marking = "var(--scene-marking)";
const road = "var(--scene-asphalt)";
const grass = "var(--scene-grass)";
const pavement = "var(--scene-pavement)";
const bikePath = "var(--scene-bikepath)";

/** A car seen from above; `angle` is its heading in degrees, 0 = up the page. */
function Car({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect
        x="-10"
        y="-17"
        width="20"
        height="34"
        rx="5"
        fill="var(--scene-car)"
        stroke={ink}
        strokeWidth="2"
      />
      <rect x="-7" y="-11" width="14" height="7" rx="2" fill={ink} />
      <rect x="-7" y="7" width="14" height="5" rx="2" fill={ink} opacity="0.6" />
    </g>
  );
}

/** A cyclist seen from above; the yellow one is you. */
function Bike({ x, y, angle, you }: { x: number; y: number; angle: number; you?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <line y1="-15" y2="15" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <line x1="-7" x2="7" y1="-8" y2="-8" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
      <circle
        cy="2"
        r="7"
        fill={you ? "var(--scene-you)" : "var(--scene-flow-bike)"}
        stroke={ink}
        strokeWidth="2"
      />
    </g>
  );
}

/** A lorry seen from above, cab at the front. */
function Lorry({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="-15"
        y="-10"
        width="30"
        height="78"
        rx="3"
        fill={pavement}
        stroke={ink}
        strokeWidth="2"
      />
      <rect
        x="-14"
        y="-34"
        width="28"
        height="22"
        rx="5"
        fill="var(--scene-car)"
        stroke={ink}
        strokeWidth="2"
      />
      <rect x="-11" y="-30" width="22" height="7" rx="2" fill={ink} />
    </g>
  );
}

/**
 * A row of shark teeth centred on (x, y), `width` wide. With angle 0 the points face down the
 * page, at traffic coming up it; rotate to face other traffic.
 */
function Teeth({
  x,
  y,
  width,
  angle,
  count,
}: {
  x: number;
  y: number;
  width: number;
  angle: number;
  count: number;
}) {
  const step = width / count;
  const depth = step * 1.3;
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      fill={marking}
      stroke={ink}
      strokeWidth="0.75"
    >
      {Array.from({ length: count }, (_, i) => {
        const left = -width / 2 + i * step + step * 0.12;
        const right = left + step * 0.76;
        return <path key={i} d={`M${left} 0 L${right} 0 L${(left + right) / 2} ${depth} Z`} />;
      })}
    </g>
  );
}

/** A traffic light seen from the side, its lamp lit green or red. */
function Light({ x, y, green }: { x: number; y: number; green: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-6" y="-13" width="12" height="26" rx="3" fill={ink} />
      <circle cy="-6" r="3.5" fill={green ? "var(--scene-light-off)" : "var(--scene-sign-red)"} />
      <circle cy="6" r="3.5" fill={green ? "var(--scene-light-green)" : "var(--scene-light-off)"} />
    </g>
  );
}

/** A blue priority number, as in the drawings of real junctions: who goes first. */
function Order({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g className="scene-order" transform={`translate(${x} ${y})`}>
      <circle r="11" />
      <text>{n}</text>
    </g>
  );
}

/** A dashed white line along the middle of a road. */
function CentreLine({ d }: { d: string }) {
  return <path d={d} stroke={marking} strokeWidth="2.5" strokeDasharray="12 10" fill="none" />;
}

/** Shark teeth: a side street joins a main road, and you wait behind the teeth. */
function SharkTeeth() {
  return (
    <>
      <rect width="300" height="300" fill={grass} />
      <rect y="70" width="300" height="90" fill={road} />
      <rect x="105" y="160" width="90" height="140" fill={road} />
      <CentreLine d="M0 115 H300" />
      <Teeth x={150} y={166} width={86} angle={0} count={6} />
      {/* the give-way sign: a red-bordered triangle, point down */}
      <line x1="222" y1="176" x2="222" y2="226" stroke={ink} strokeWidth="3" />
      <path
        d="M204 170 H240 L222 200 Z"
        fill={marking}
        stroke="var(--scene-sign-red)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <Car x={95} y={138} angle={90} />
      <Bike x={172} y={232} angle={0} you />
      <Order x={95} y={100} n={1} />
      <Order x={140} y={240} n={2} />
    </>
  );
}

/** A roundabout with a red cycle path around it and shark teeth on each road. */
function Roundabout() {
  return (
    <>
      <rect width="300" height="300" fill={grass} />
      <rect x="122" width="56" height="300" fill={road} />
      <rect y="122" width="300" height="56" fill={road} />
      <circle cx="150" cy="150" r="70" fill={road} />
      <circle cx="150" cy="150" r="38" fill={grass} stroke={pavement} strokeWidth="4" />
      <circle cx="150" cy="150" r="92" fill="none" stroke={bikePath} strokeWidth="16" />
      <Teeth x={150} y={250} width={54} angle={0} count={5} />
      <Teeth x={150} y={50} width={54} angle={180} count={5} />
      <Teeth x={50} y={150} width={54} angle={90} count={5} />
      <Teeth x={250} y={150} width={54} angle={-90} count={5} />
      <Car x={164} y={280} angle={0} />
      <Car x={150} y={95} angle={-90} />
      <Bike x={58} y={150} angle={180} you />
    </>
  );
}

/** Priority to the right: two quiet streets cross with no markings at all. */
function PriorityRight() {
  return (
    <>
      <rect width="300" height="300" fill={pavement} />
      {[
        { x: 0, y: 0 },
        { x: 190, y: 0 },
        { x: 0, y: 190 },
        { x: 190, y: 190 },
      ].map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x + 8} y={y + 8} width="94" height="94" rx="10" fill={grass} />
      ))}
      <rect x="110" width="80" height="300" fill={road} />
      <rect y="110" width="300" height="80" fill={road} />
      <Car x={250} y={132} angle={-90} />
      <Bike x={170} y={245} angle={0} you />
      <Order x={250} y={96} n={1} />
      <Order x={202} y={262} n={2} />
    </>
  );
}

/** All directions green: every bike light is green and the cars wait at red. */
function AllGreen() {
  return (
    <>
      <rect width="300" height="300" fill={grass} />
      <rect x="105" width="90" height="300" fill={road} />
      <rect y="105" width="300" height="90" fill={road} />
      {/* the cars' stop lines */}
      <path
        d="M150 220 H195 M105 80 H150 M80 150 V195 M220 105 V150"
        stroke={marking}
        strokeWidth="4"
      />
      <Car x={172} y={248} angle={0} />
      <Car x={52} y={172} angle={90} />
      <Light x={210} y={232} green={false} />
      <Light x={68} y={212} green={false} />
      <Bike x={160} y={192} angle={-20} you />
      <Bike x={130} y={100} angle={160} />
      <Bike x={100} y={160} angle={110} />
      <Bike x={205} y={128} angle={-115} />
      <Light x={92} y={92} green />
      <Light x={208} y={92} green />
    </>
  );
}

/** A bicycle street: red from one side to the other, and the car follows the bike. */
function BicycleStreet() {
  return (
    <>
      <rect width="300" height="300" fill={grass} />
      <rect x="70" width="160" height="300" fill={pavement} />
      <rect x="92" width="116" height="300" fill={bikePath} />
      {/* the sign at the start: a bike, and a car as its guest */}
      <line x1="252" y1="210" x2="252" y2="268" stroke={ink} strokeWidth="3" />
      <rect
        x="234"
        y="176"
        width="36"
        height="44"
        rx="3"
        fill={marking}
        stroke={ink}
        strokeWidth="2"
      />
      <g transform="translate(252 190) rotate(90) scale(0.6)">
        <Bike x={0} y={0} angle={0} />
      </g>
      <g transform="translate(252 208) scale(0.45)">
        <Car x={0} y={0} angle={90} />
      </g>
      <Bike x={150} y={120} angle={0} you />
      <Car x={150} y={215} angle={0} />
    </>
  );
}

/** A bike box at traffic lights: you wait in front of the lorry, out of its blind spot. */
function BikeBox() {
  return (
    <>
      <rect width="300" height="300" fill={grass} />
      <rect y="0" width="300" height="70" fill={road} />
      <rect x="80" y="70" width="160" height="230" fill={road} />
      <CentreLine d="M160 70 V300" />
      <rect x="214" y="170" width="26" height="130" fill={bikePath} />
      {/* the bike box, with its white bicycle, in front of the cars' stop line */}
      <rect x="164" y="96" width="76" height="70" fill={bikePath} />
      <path d="M164 96 H240" stroke={marking} strokeWidth="3" />
      <path d="M164 170 H214" stroke={marking} strokeWidth="4" />
      <g fill="none" stroke={marking} strokeWidth="2.5">
        <circle cx="186" cy="140" r="8" />
        <circle cx="214" cy="140" r="8" />
        <path d="M186 140 L196 126 L208 126 L214 140 M196 126 L200 140 L208 126 M194 122 H200" />
      </g>
      {/* the blind spot: where the lorry driver can't see a bike */}
      <path d="M204 176 L246 168 L246 250 L204 236 Z" fill={ink} opacity="0.2" />
      <Lorry x={188} y={210} />
      <Bike x={226} y={118} angle={0} you />
      <Light x={256} y={88} green={false} />
    </>
  );
}

/* eslint-enable no-magic-numbers */

const sketches: Record<string, () => ReactNode> = {
  sharkteeth: SharkTeeth,
  roundabout: Roundabout,
  equal: PriorityRight,
  allgreen: AllGreen,
  fietsstraat: BicycleStreet,
  bikebox: BikeBox,
};

export function LessonSketch({ id, label }: { id: string; label: string }) {
  const Sketch = sketches[id];
  if (!Sketch) return null;
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label={label} className="block h-auto w-full">
      <Sketch />
    </svg>
  );
}
