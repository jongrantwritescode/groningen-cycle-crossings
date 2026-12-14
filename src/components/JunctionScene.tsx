import { cn } from "@/lib/utils";
import { useI18n } from "@/hooks/use-i18n";
import { ACTOR_KIND, MARK_TYPE } from "@/lib/kinds";
import { SIZE } from "@/lib/scene-model";

import { ANNOTATION } from "./annotation";

import type { PartId } from "@/lib/rules";
import type {
  Actor,
  Badge,
  CrossMark,
  FlowLine,
  Label,
  OrderMark,
  SceneModel,
} from "@/lib/scene-model";
import type { Annotation } from "./types/Annotation";
import type { HotPart } from "./types/HotPart";

export type { Annotation } from "./types/Annotation";

/** JunctionScene - Renders a scene model as an SVG drawing: streets, traffic, markings, road users, labels and annotations. */

// Sizes of painted markings: `_M` in metres (times the scene's pixels per metre), `_PX` in pixels.
const ZEBRA_BAR_LENGTH_M = 3;
const ZEBRA_BAR_WIDTH_M = 0.55;
const BIKE_BOX_DEPTH_M = 4.5;
const BIKE_BOX_MIN_DEPTH_PX = 20;
const BIKE_BOX_LINE_M = 0.35;
const BIKE_BOX_MIN_LINE_PX = 2;
/** how far each wheel of the painted bicycle sits from the middle of the bike box */
const BICYCLE_WHEEL_OFFSET_PX = 4;
const STOP_LINE_WIDTH_M = 0.6;
const STOP_LINE_MIN_WIDTH_PX = 3.5;
const TEETH_COUNT = 3;
const TOOTH_BASE_M = 1.1;
const TOOTH_MIN_BASE_PX = 8;
/** the row's length in tooth bases that three teeth take: 3 × TOOTH_STEP − TOOTH_GAP */
const TEETH_ROW_IN_BASES = 3.6;
const TOOTH_LENGTH_M = 1.6;
const TOOTH_MIN_LENGTH_PX = 11;
/** distance from the start of one tooth to the next, in tooth bases */
const TOOTH_STEP = 1.3;
/** the gap after a tooth, in tooth bases */
const TOOTH_GAP = 0.3;
/** how far below the yellow bike its "you" label sits, in the bike's own units */
const YOU_LABEL_OFFSET = 30;

/** bike space is the one surface that also shows on the map view, where the streets are the map's */
const bikeSpace: ReadonlySet<PartId> = new Set(["bikelane", "cyclepath", "fietsstraat"]);
function ActorShape({ actor }: { actor: Actor }) {
  const transform = `translate(${actor.x.toFixed(1)} ${actor.y.toFixed(1)}) rotate(${actor.rot.toFixed(0)}) scale(${actor.size.toFixed(2)})`;
  if (actor.kind === ACTOR_KIND.car) {
    return (
      <g transform={transform}>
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
  return (
    <g transform={transform}>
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
      <circle cy={2} r={6.5} fill="var(--scene-you)" stroke="var(--scene-ink)" strokeWidth={2} />
    </g>
  );
}

function Marking({ mark, scale }: { mark: CrossMark; scale: number }) {
  const transform = `translate(${mark.x.toFixed(1)} ${mark.y.toFixed(1)}) rotate(${mark.angle})`;
  if (mark.type === MARK_TYPE.zebra) {
    return (
      <line
        transform={transform}
        y1={mark.from}
        y2={mark.to}
        stroke="var(--scene-marking)"
        strokeWidth={ZEBRA_BAR_LENGTH_M * scale}
        strokeDasharray={`${ZEBRA_BAR_WIDTH_M * scale} ${ZEBRA_BAR_WIDTH_M * scale}`}
      />
    );
  }
  if (mark.type === MARK_TYPE.box) {
    // a bike box: red waiting area running forward from the cars' stop line to the bikes' own
    const depth = Math.max(BIKE_BOX_DEPTH_M * scale, BIKE_BOX_MIN_DEPTH_PX);
    const mid = (mark.from + mark.to) / 2;
    const line = Math.max(BIKE_BOX_LINE_M * scale, BIKE_BOX_MIN_LINE_PX);
    return (
      <g transform={transform}>
        <rect
          y={mark.from}
          width={depth}
          height={mark.to - mark.from}
          fill="var(--scene-bikepath)"
          stroke="var(--scene-ink)"
          strokeWidth={1}
        />
        <g stroke="var(--scene-marking)" strokeWidth={line}>
          <line y1={mark.from} y2={mark.to} />
          <line x1={depth} x2={depth} y1={mark.from} y2={mark.to} />
        </g>
        {/* the white bicycle painted in the box */}
        <g fill="none" stroke="var(--scene-marking)" strokeWidth={1.4}>
          <circle cx={depth / 2 - BICYCLE_WHEEL_OFFSET_PX} cy={mid} r={2.6} />
          <circle cx={depth / 2 + BICYCLE_WHEEL_OFFSET_PX} cy={mid} r={2.6} />
          <line
            x1={depth / 2 - BICYCLE_WHEEL_OFFSET_PX}
            x2={depth / 2 + BICYCLE_WHEEL_OFFSET_PX}
            y1={mid}
            y2={mid}
          />
        </g>
      </g>
    );
  }
  if (mark.type === MARK_TYPE.stop) {
    return (
      <line
        transform={transform}
        y1={mark.from}
        y2={mark.to}
        stroke="var(--scene-marking)"
        strokeWidth={Math.max(STOP_LINE_WIDTH_M * scale, STOP_LINE_MIN_WIDTH_PX)}
      />
    );
  }
  // shark teeth: points face the traffic that has to give way
  // Fit three teeth even across narrow bike lanes, without extending the mapped row.
  const count = TEETH_COUNT;
  const base = Math.min(
    Math.max(TOOTH_BASE_M * scale, TOOTH_MIN_BASE_PX),
    (mark.to - mark.from) / TEETH_ROW_IN_BASES,
  );
  const long = Math.max(TOOTH_LENGTH_M * scale, TOOTH_MIN_LENGTH_PX);
  const step = base * TOOTH_STEP;
  const start = mark.from + (mark.to - mark.from - (count * step - base * TOOTH_GAP)) / 2;
  return (
    <g
      className="scene-teeth"
      data-testid="shark-teeth"
      transform={transform}
      fill="var(--scene-marking)"
      stroke="var(--scene-ink)"
      strokeWidth={1.5}
      strokeLinejoin="round"
    >
      <line y1={mark.from} y2={mark.to} stroke="transparent" strokeWidth={long * 2} fill="none" />
      {Array.from({ length: count }, (_, i) => {
        const y = start + i * step;
        return <polygon key={i} points={`0,${y} 0,${y + base} ${-long},${y + base / 2}`} />;
      })}
    </g>
  );
}

function SignalIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <rect
        x={-5.5}
        y={-12.5}
        width={11}
        height={25}
        rx={3.5}
        fill="var(--scene-ink)"
        stroke="var(--scene-marking)"
        strokeWidth={1.5}
      />
      <circle cy={-7} r={2.6} fill="var(--scene-sign-red)" />
      <circle r={2.6} fill="var(--scene-amber)" />
      <circle cy={7} r={2.6} fill="var(--scene-light-green)" />
    </g>
  );
}

function hotPart(
  interactive: boolean,
  active: PartId | null,
  onActivate: ((part: PartId) => void) | undefined,
): HotPart {
  return (part) =>
    interactive
      ? {
          className: cn("scene-part", active === part && "is-active"),
          onMouseEnter: () => onActivate?.(part),
          onClick: () => onActivate?.(part),
        }
      : {};
}

function SceneStreets({
  model,
  overlay,
  hot,
}: {
  model: SceneModel;
  overlay: boolean;
  hot: HotPart;
}) {
  const strokes = overlay ? model.strokes.filter((s) => bikeSpace.has(s.part)) : model.strokes;
  return (
    <g aria-hidden="true" fill="none" strokeLinejoin="round" className="scene-streets">
      {strokes.map((stroke, i) => (
        <path
          key={i}
          d={stroke.d}
          stroke={stroke.color}
          strokeWidth={stroke.width}
          strokeLinecap={stroke.cap ?? "round"}
          strokeDasharray={stroke.dash}
          {...(stroke.inert ? { pointerEvents: "none" } : hot(stroke.part))}
        />
      ))}
    </g>
  );
}

function SceneMarkings({ marks, scale, hot }: { marks: CrossMark[]; scale: number; hot: HotPart }) {
  return marks.map((mark, i) => (
    <g key={i} {...hot(mark.part)}>
      <Marking mark={mark} scale={scale} />
    </g>
  ));
}

function SceneActors({ actors, you }: { actors: Actor[]; you: string }) {
  return (
    <g aria-hidden="true" className="scene-actors">
      {actors.map((actor, i) => (
        <g key={i}>
          <ActorShape actor={actor} />
          {actor.kind === ACTOR_KIND.you && (
            <text x={actor.x} y={actor.y + YOU_LABEL_OFFSET * actor.size}>
              {you}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

function SceneLabelPaths({ labels }: { labels: Label[] }) {
  return labels.map((label) => <path key={label.id} id={label.id} d={label.d} />);
}

function SceneLabels({ labels }: { labels: Label[] }) {
  return labels.map((label) => (
    <text key={label.id}>
      <textPath href={`#${label.id}`} startOffset="50%">
        {label.text}
      </textPath>
    </text>
  ));
}

function SceneOrder({ order }: { order: OrderMark[] }) {
  return (
    <g aria-hidden="true" className="scene-order">
      {order.map((mark, i) => (
        <g key={i}>
          <circle cx={mark.x} cy={mark.y} r={11} />
          <text x={mark.x} y={mark.y}>
            {mark.n}
          </text>
        </g>
      ))}
    </g>
  );
}

function SceneBadges({
  badges,
  overlay,
  active,
  onActivate,
}: {
  badges: Badge[];
  overlay: boolean;
  active: PartId | null;
  onActivate: ((part: PartId) => void) | undefined;
}) {
  const { m } = useI18n();
  return badges.map((badge) => (
    <g
      key={badge.part}
      role="button"
      tabIndex={overlay ? -1 : 0}
      aria-label={m.parts[badge.part].label}
      aria-pressed={active === badge.part}
      className={cn("scene-part scene-badge", active === badge.part && "is-active")}
      onMouseEnter={() => onActivate?.(badge.part)}
      onFocus={() => onActivate?.(badge.part)}
      onClick={() => onActivate?.(badge.part)}
    >
      <circle cx={badge.x} cy={badge.y} r={13} />
      <text x={badge.x} y={badge.y}>
        {badge.letter}
      </text>
    </g>
  ));
}

function SceneTraffic({ flows }: { flows: FlowLine[] }) {
  return flows.map((flow, i) => <path key={i} d={flow.d} className={`flow flow-${flow.kind}`} />);
}

/** The svg element's class and role: a still picture is an image, a live drawing a group of parts. */
function sceneFrame(still: boolean, overlay: boolean) {
  return {
    className: cn("block h-auto w-full", still && "scene-still", overlay && "scene-overlay"),
    role: still ? "img" : "group",
  };
}

function SceneGround({ overlay }: { overlay: boolean }) {
  return overlay ? null : <rect width={SIZE} height={SIZE} fill="var(--scene-grass)" />;
}

/** Priority numbers or letter callouts, whichever annotation is chosen. */
function SceneAnnotations({
  model,
  annotation,
  overlay,
  active,
  onActivate,
}: {
  model: SceneModel;
  annotation: Annotation;
  overlay: boolean;
  active: PartId | null;
  onActivate: ((part: PartId) => void) | undefined;
}) {
  if (annotation === ANNOTATION.priority) return <SceneOrder order={model.order} />;
  return (
    <SceneBadges badges={model.badges} overlay={overlay} active={active} onActivate={onActivate} />
  );
}

export function JunctionScene({
  model,
  name,
  active = null,
  onActivate,
  still = false,
  overlay = false,
  annotation = ANNOTATION.markings,
  showAnnotations = true,
  showTraffic = true,
}: {
  model: SceneModel;
  name: string;
  active?: PartId | null;
  onActivate?: (part: PartId) => void;
  /** a plain picture: no motion, no letters, nothing to roll over */
  still?: boolean;
  /** only what a map doesn't show itself (red bike space, moving traffic lines, markings, letters, numbers), to lay over a map */
  overlay?: boolean;
  /** Switch callout letters and priority numbers without hiding real road markings. */
  annotation?: Annotation;
  /** Hide callout letters and priority numbers, keeping physical markings and street names. */
  showAnnotations?: boolean;
  /** Show or hide the animated traffic-direction lines independently of annotations. */
  showTraffic?: boolean;
}) {
  const { t } = useI18n();
  const annotated = !still && showAnnotations;
  const hot = hotPart(annotated && annotation !== ANNOTATION.priority, active, onActivate);
  // the street names, road users and label paths belong to the full drawing only
  const full = !still && !overlay;
  const teeth = model.marks.filter((mark) => mark.type === MARK_TYPE.teeth);
  const otherMarks = model.marks.filter((mark) => mark.type !== MARK_TYPE.teeth);

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      {...sceneFrame(still, overlay)}
      aria-label={t("drawingOf", { name })}
    >
      <defs>
        {/* label paths are looked up by id, which several still pictures on one page would share */}
        {full && <SceneLabelPaths labels={model.labels} />}
      </defs>

      <SceneGround overlay={overlay} />

      <SceneStreets model={model} overlay={overlay} hot={hot} />

      <g aria-hidden="true">{showTraffic && <SceneTraffic flows={model.flows} />}</g>

      <g aria-hidden="true">
        <SceneMarkings marks={otherMarks} scale={model.scale} hot={hot} />
        {model.signals.map(([x, y], i) => (
          <g key={i} {...hot("signals")}>
            <SignalIcon x={x} y={y} />
          </g>
        ))}
      </g>

      {full && <SceneActors actors={model.actors} you={t("sceneYou")} />}

      <g aria-hidden="true" className="scene-label">
        {full && <SceneLabels labels={model.labels} />}
      </g>

      {/* Teeth stay above painted bike space, other markings and decorative traffic in both views. */}
      <g aria-hidden="true">
        <SceneMarkings marks={teeth} scale={model.scale} hot={hot} />
      </g>

      {annotated && (
        <SceneAnnotations
          model={model}
          annotation={annotation}
          overlay={overlay}
          active={active}
          onActivate={onActivate}
        />
      )}
    </svg>
  );
}
