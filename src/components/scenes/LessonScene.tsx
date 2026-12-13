import type { ReactElement } from "react";

import type { SceneId } from "@/lib/lessons";

import {
  asphalt,
  Bike,
  bikepath,
  Car,
  Flow,
  grass,
  marking,
  Part,
  pavement,
  PrioritySign,
  SceneDefs,
  SharkTeeth,
  Signal,
  TextSign,
  Truck,
  YieldSign,
} from "./primitives";

const dash = { stroke: marking, strokeWidth: 3, strokeDasharray: "14 12" } as const;

function SharkTeethScene() {
  return (
    <>
      <rect width={600} height={600} fill={grass} />
      <rect y={220} width={600} height={160} fill={asphalt} />
      <rect x={255} y={380} width={90} height={220} fill={asphalt} />
      <line x1={0} x2={600} y1={300} y2={300} {...dash} />
      <line x1={300} x2={300} y1={410} y2={600} {...dash} />

      <Part id="lane" at={[520, 367]}>
        <rect y={220} width={600} height={26} fill={bikepath} />
        <rect y={354} width={600} height={26} fill={bikepath} />
        <line x1={0} x2={600} y1={247} y2={247} {...dash} strokeWidth={2} />
        <line x1={0} x2={600} y1={353} y2={353} {...dash} strokeWidth={2} />
      </Part>

      <Flow kind="car" d="M20 327H580" />
      <Flow kind="car" d="M580 273H20" />
      <Flow kind="bike" d="M20 367H470" />
      <Flow kind="bike" d="M580 233H20" />
      <Car x={150} y={327} rot={90} />
      <Car x={470} y={273} rot={-90} />
      <Bike x={400} y={233} rot={-90} />

      <Part id="priority" at={[152, 180]}>
        <PrioritySign x={105} y={180} />
      </Part>
      <Part id="yield" at={[420, 425]}>
        <YieldSign x={378} y={425} />
      </Part>
      <Part id="teeth" at={[277, 396]}>
        <rect x={298} y={382} width={48} height={20} fill="transparent" />
        <SharkTeeth x={302} y={385} count={3} />
      </Part>
      <Part id="you" at={[322, 505]}>
        <Flow kind="wait" d="M322 585V440" />
        <Bike x={322} y={455} you />
      </Part>
    </>
  );
}

function RoundaboutScene() {
  return (
    <>
      <rect width={600} height={600} fill={grass} />
      <rect x={265} width={70} height={600} fill={asphalt} />
      <rect y={265} width={600} height={70} fill={asphalt} />
      <Part id="ring" at={[169, 169]}>
        <circle cx={300} cy={300} r={185} fill="none" stroke={bikepath} strokeWidth={24} />
      </Part>
      <circle cx={300} cy={300} r={150} fill={asphalt} />
      <circle cx={300} cy={300} r={78} fill={grass} stroke={marking} strokeWidth={3} />

      <Part id="teeth" at={[362, 512]}>
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a} 300 300)`}>
            <SharkTeeth x={304} y={500} count={2} />
            <SharkTeeth x={304} y={453} count={2} />
            <SharkTeeth x={296} y={472} count={2} rot={180} />
          </g>
        ))}
      </Part>

      <Flow kind="car" d="M415 300A115 115 0 1 0 300 415" />
      <Flow kind="bike" d="M485 300A185 185 0 1 0 300 485" />
      <Car x={300} y={185} rot={-90} />

      <Part id="direction" at={[300, 258]}>
        <circle cx={300} cy={305} r={26} fill="var(--scene-sign-blue)" stroke={marking} strokeWidth={3} />
        <circle
          cx={300}
          cy={305}
          r={13}
          fill="none"
          stroke={marking}
          strokeWidth={5}
          strokeDasharray="18 9.2"
        />
      </Part>
      <Part id="signal" at={[466, 462]}>
        <Bike x={431} y={431} rot={45} you />
        <line
          x1={440}
          y1={436}
          x2={456}
          y2={428}
          stroke="var(--scene-you)"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </Part>
      <Part id="car" at={[352, 562]}>
        <Flow kind="wait" d="M318 592V538" />
        <Car x={318} y={556} />
      </Part>
    </>
  );
}

function AllGreenScene() {
  return (
    <>
      <rect width={600} height={600} fill={grass} />
      <rect x={240} width={120} height={600} fill={asphalt} />
      <rect y={240} width={600} height={120} fill={asphalt} />
      {[212, 368].map((v) => (
        <g key={v}>
          <rect x={v} width={20} height={600} fill={bikepath} />
          <rect y={v} width={600} height={20} fill={bikepath} />
        </g>
      ))}
      <line x1={300} x2={300} y1={0} y2={200} {...dash} />
      <line x1={300} x2={300} y1={400} y2={600} {...dash} />
      <line x1={0} x2={200} y1={300} y2={300} {...dash} />
      <line x1={400} x2={600} y1={300} y2={300} {...dash} />

      <Part id="cars" at={[330, 520]}>
        <g stroke={marking} strokeWidth={5}>
          <line x1={302} x2={360} y1={398} y2={398} />
          <line x1={240} x2={298} y1={202} y2={202} />
          <line x1={202} x2={202} y1={302} y2={360} />
          <line x1={398} x2={398} y1={240} y2={298} />
        </g>
        <Car x={330} y={440} />
        <Car x={270} y={150} rot={180} />
        <Car x={150} y={330} rot={90} />
        <Signal x={250} y={425} state="red" />
      </Part>

      <Flow kind="bike" d="M222 12V588" />
      <Flow kind="bike" d="M12 378H588" />
      <Flow kind="bike" d="M374 588V12" />
      <Flow kind="bike" d="M588 222H12" />

      <Part id="diagonal" at={[300, 300]}>
        <path d="M384 585V400L215 228H40" fill="none" stroke="transparent" strokeWidth={22} />
        <Flow kind="bike" d="M384 585V400L215 228H40" />
        <Bike x={335} y={350} rot={-45} you />
      </Part>
      <Part id="each-other" at={[415, 265]}>
        <Bike x={374} y={300} />
        <Bike x={455} y={222} rot={-90} />
      </Part>
      <Part id="light" at={[520, 420]}>
        <Signal x={412} y={420} state="green" />
        <TextSign x={468} y={470} lines={["Tegelijk", "groen"]} width={74} tone="white" />
      </Part>
    </>
  );
}

function FietsstraatScene() {
  return (
    <>
      <rect width={600} height={600} fill={grass} />
      <rect x={260} y={390} width={80} height={210} fill={asphalt} />
      <rect y={200} width={600} height={200} fill={pavement} />
      <Part id="surface" at={[540, 300]}>
        <rect y={220} width={600} height={160} fill={bikepath} />
        <rect y={220} width={600} height={12} fill={asphalt} />
        <rect y={368} width={600} height={12} fill={asphalt} />
        <rect y={295} width={600} height={10} fill="var(--scene-brick)" />
      </Part>

      <Flow kind="bike" d="M345 338H580" />
      <Flow kind="bike" d="M580 262H20" />
      <Bike x={440} y={262} rot={-90} />

      <Part id="sign" at={[196, 140]}>
        <TextSign x={100} y={140} lines={["Fietsstraat", "auto te gast"]} width={120} />
      </Part>
      <Part id="guest" at={[105, 300]}>
        <Flow kind="car" d="M30 338H75" />
        <Car x={115} y={338} rot={90} />
      </Part>
      <Part id="abreast" at={[300, 300]}>
        <Bike x={300} y={325} rot={90} you />
        <Bike x={300} y={351} rot={90} />
      </Part>
      <Part id="exit" at={[280, 450]}>
        <rect x={260} y={380} width={80} height={20} fill={pavement} stroke="var(--scene-ink)" strokeWidth={1.5} strokeDasharray="4 4" />
        <Flow kind="wait" d="M318 590V470" />
        <Car x={318} y={490} />
      </Part>
    </>
  );
}

function EqualScene() {
  return (
    <>
      <rect width={600} height={600} fill={grass} />
      <rect x={255} width={90} height={600} fill="var(--scene-brick)" />
      <rect y={255} width={600} height={90} fill="var(--scene-brick)" />

      <Part id="nomarks" at={[300, 300]}>
        <circle cx={300} cy={300} r={40} fill="transparent" stroke={marking} strokeWidth={2} strokeDasharray="5 7" />
      </Part>
      <Part id="right" at={[470, 238]}>
        <Flow kind="car" d="M420 278H20" />
        <Car x={455} y={278} rot={-90} />
      </Part>
      <Part id="left" at={[140, 364]}>
        <Flow kind="wait" d="M30 322H100" />
        <Car x={140} y={322} rot={90} />
      </Part>
      <Part id="you" at={[364, 485]}>
        <Flow kind="wait" d="M322 590V500" />
        <Flow kind="bike" d="M322 440V20" />
        <Bike x={322} y={478} you />
      </Part>
      <Part id="zone" at={[470, 440]}>
        <circle cx={420} cy={440} r={24} fill={marking} stroke="var(--scene-sign-red)" strokeWidth={6} />
        <text
          x={420}
          y={441}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={19}
          fontWeight={800}
          fontFamily="var(--font-sans)"
          fill="var(--scene-ink)"
        >
          30
        </text>
      </Part>
    </>
  );
}

function BikeBoxScene() {
  return (
    <>
      <rect width={600} height={600} fill={grass} />
      <rect x={230} width={140} height={600} fill={asphalt} />
      <rect y={200} width={600} height={120} fill={asphalt} />
      <line x1={300} x2={300} y1={410} y2={600} {...dash} />
      <line x1={300} x2={300} y1={0} y2={190} {...dash} />
      <line x1={0} x2={220} y1={260} y2={260} {...dash} />
      <line x1={380} x2={600} y1={260} y2={260} {...dash} />

      <Flow kind="car" d="M580 230H20" />
      <Car x={470} y={230} rot={-90} />

      <Part id="lane" at={[357, 572]}>
        <rect x={346} y={400} width={24} height={200} fill={bikepath} />
        <line x1={345} x2={345} y1={400} y2={600} stroke={marking} strokeWidth={2} />
      </Part>
      <Part id="box" at={[272, 372]}>
        <rect x={302} y={345} width={68} height={55} fill={bikepath} />
        <line x1={302} x2={370} y1={343} y2={343} stroke={marking} strokeWidth={5} />
        <line x1={302} x2={345} y1={402} y2={402} stroke={marking} strokeWidth={5} />
        <Bike x={322} y={372} you />
      </Part>

      <Flow kind="wait" d="M322 595V535" />
      <Truck x={322} y={475} />
      <Part id="blindspot" at={[425, 470]}>
        <polygon
          points="337,425 400,405 400,520 337,500"
          fill="var(--scene-sign-red)"
          opacity={0.45}
          stroke="var(--scene-sign-red)"
          strokeWidth={2}
          strokeDasharray="6 5"
        />
        <g opacity={0.75}>
          <Bike x={358} y={462} />
        </g>
        <path d="M348 448L368 476M368 448L348 476" stroke={marking} strokeWidth={4} strokeLinecap="round" />
      </Part>
      <Part id="rightfree" at={[525, 372]}>
        <Signal x={392} y={365} state="red" />
        <path d="M358 400V335Q358 292 400 292H580" fill="none" stroke="transparent" strokeWidth={18} />
        <Flow kind="bike" d="M358 400V335Q358 292 400 292H580" />
        <TextSign x={465} y={372} lines={["Rechtsaf voor", "fietsers vrij"]} width={104} />
      </Part>
    </>
  );
}

/**
 * Where the priority numbers sit in each drawing: entry 0 holds the spots for whoever goes first,
 * in the same order as the lesson's "Who goes first" list.
 */
const orderSpots: Record<SceneId, [number, number][][]> = {
  sharkteeth: [
    [
      [106, 327],
      [514, 273],
      [432, 233],
    ],
    [[294, 462]],
  ],
  roundabout: [[[392, 460]], [[346, 196]], [[286, 560]]],
  equal: [[[500, 278]], [[284, 478]], [[186, 322]]],
  allgreen: [
    [
      [316, 384],
      [486, 222],
    ],
    [
      [330, 484],
      [270, 106],
      [106, 330],
    ],
  ],
  fietsstraat: [
    [
      [266, 338],
      [472, 262],
    ],
    [[160, 338]],
    [[286, 500]],
  ],
  bikebox: [[[516, 230]], [[322, 330]], [[272, 478]]],
};

const scenes: Record<SceneId, () => ReactElement> = {
  sharkteeth: SharkTeethScene,
  roundabout: RoundaboutScene,
  allgreen: AllGreenScene,
  fietsstraat: FietsstraatScene,
  equal: EqualScene,
  bikebox: BikeBoxScene,
};

export function LessonScene({ scene, title }: { scene: SceneId; title: string }) {
  const Scene = scenes[scene];
  return (
    <svg
      viewBox="0 0 600 600"
      className="lesson-scene block h-auto w-full"
      role="group"
      aria-label={`Drawing: ${title}`}
    >
      <SceneDefs />
      <Scene />
      <g aria-hidden="true" className="scene-order">
        {orderSpots[scene].map((spots, i) =>
          spots.map(([x, y]) => (
            <g key={`${i}-${x}-${y}`}>
              <circle cx={x} cy={y} r={12} />
              <text x={x} y={y}>
                {i + 1}
              </text>
            </g>
          )),
        )}
      </g>
    </svg>
  );
}
