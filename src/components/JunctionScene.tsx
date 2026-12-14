import { cn } from "@/lib/utils";
import { useI18n } from "@/hooks/use-i18n";
import type { PartId } from "@/lib/rules";
import { SIZE, type Actor, type CrossMark, type SceneModel } from "@/lib/scene-model";

/** bike space is the one surface that also shows on the map view, where the streets are the map's */
const bikeSpace: ReadonlySet<PartId> = new Set(["bikelane", "cyclepath", "fietsstraat"]);

export type Annotation = "markings" | "priority";

function ActorShape({ actor }: { actor: Actor }) {
  const transform = `translate(${actor.x.toFixed(1)} ${actor.y.toFixed(1)}) rotate(${actor.rot.toFixed(0)}) scale(${actor.size.toFixed(2)})`;
  if (actor.kind === "car") {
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
  if (mark.type === "zebra") {
    return (
      <line
        transform={transform}
        y1={mark.from}
        y2={mark.to}
        stroke="var(--scene-marking)"
        strokeWidth={3 * scale}
        strokeDasharray={`${0.55 * scale} ${0.55 * scale}`}
      />
    );
  }
  if (mark.type === "box") {
    // a bike box: red waiting area running forward from the cars' stop line to the bikes' own
    const depth = Math.max(4.5 * scale, 20);
    const mid = (mark.from + mark.to) / 2;
    const line = Math.max(0.35 * scale, 2);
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
          <circle cx={depth / 2 - 4} cy={mid} r={2.6} />
          <circle cx={depth / 2 + 4} cy={mid} r={2.6} />
          <line x1={depth / 2 - 4} x2={depth / 2 + 4} y1={mid} y2={mid} />
        </g>
      </g>
    );
  }
  if (mark.type === "stop") {
    return (
      <line
        transform={transform}
        y1={mark.from}
        y2={mark.to}
        stroke="var(--scene-marking)"
        strokeWidth={Math.max(0.6 * scale, 3.5)}
      />
    );
  }
  // shark teeth: points face the traffic that has to give way
  // Fit three teeth even across narrow bike lanes, without extending the mapped row.
  const count = 3;
  const base = Math.min(Math.max(1.1 * scale, 8), (mark.to - mark.from) / 3.6);
  const long = Math.max(1.6 * scale, 11);
  const step = base * 1.3;
  const start = mark.from + (mark.to - mark.from - (count * step - base * 0.3)) / 2;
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

export function JunctionScene({
  model,
  name,
  active = null,
  onActivate,
  still = false,
  overlay = false,
  annotation = "markings",
  showAnnotations = true,
  showTraffic = true,
}: {
  model: SceneModel;
  name: string;
  active?: PartId | null;
  onActivate?: (part: PartId) => void;
  /** a plain picture: no motion, no letters, nothing to roll over */
  still?: boolean;
  /** only what a map doesn't show itself (red bike space, arrows, markings, letters, numbers), to lay over a map */
  overlay?: boolean;
  /** Switch callout letters and priority numbers without hiding real road markings. */
  annotation?: Annotation;
  /** Hide callout letters and priority numbers, keeping physical markings and street names. */
  showAnnotations?: boolean;
  /** Show or hide the animated traffic-direction lines independently of annotations. */
  showTraffic?: boolean;
}) {
  const { m, t } = useI18n();
  // an overlay shares the page with the full drawing, so its arrowheads need ids of their own
  const arrow = overlay ? "map-arrow" : "arrow";
  const hot = (part: PartId) =>
    still || !showAnnotations || annotation === "priority"
      ? {}
      : {
          className: cn("scene-part", active === part && "is-active"),
          onMouseEnter: () => onActivate?.(part),
          onClick: () => onActivate?.(part),
        };

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={cn("block h-auto w-full", still && "scene-still", overlay && "scene-overlay")}
      role={still ? "img" : "group"}
      aria-label={t("drawingOf", { name })}
    >
      <defs>
        {(["bike", "car"] as const).map((kind) => (
          <marker
            key={kind}
            id={`${arrow}-${kind}`}
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="4.5"
            markerHeight="4.5"
            orient="auto"
          >
            <path d="M0 0L10 5L0 10z" fill={`var(--scene-flow-${kind})`} />
          </marker>
        ))}
        {/* label paths are looked up by id, which several still pictures on one page would share */}
        {!still &&
          !overlay &&
          model.labels.map((label) => <path key={label.id} id={label.id} d={label.d} />)}
      </defs>

      {!overlay && <rect width={SIZE} height={SIZE} fill="var(--scene-grass)" />}

      <g aria-hidden="true" fill="none" strokeLinejoin="round" className="scene-streets">
        {(overlay ? model.strokes.filter((s) => bikeSpace.has(s.part)) : model.strokes).map(
          (stroke, i) => (
            <path
              key={i}
              d={stroke.d}
              stroke={stroke.color}
              strokeWidth={stroke.width}
              strokeLinecap={stroke.cap ?? "round"}
              strokeDasharray={stroke.dash}
              {...(stroke.inert ? { pointerEvents: "none" } : hot(stroke.part))}
            />
          ),
        )}
      </g>

      <g aria-hidden="true">
        {showTraffic &&
          model.flows.map((flow, i) => (
            <path
              key={i}
              d={flow.d}
              className={`flow flow-${flow.kind}`}
              markerEnd={flow.head ? `url(#${arrow}-${flow.kind})` : undefined}
            />
          ))}
      </g>

      <g aria-hidden="true">
        {model.marks
          .filter((mark) => mark.type !== "teeth")
          .map((mark, i) => (
            <g key={i} {...hot(mark.part)}>
              <Marking mark={mark} scale={model.scale} />
            </g>
          ))}
        {model.signals.map(([x, y], i) => (
          <g key={i} {...hot("signals")}>
            <SignalIcon x={x} y={y} />
          </g>
        ))}
      </g>

      {!still && !overlay && (
        <g aria-hidden="true" className="scene-actors">
          {model.actors.map((actor, i) => (
            <g key={i}>
              <ActorShape actor={actor} />
              {actor.kind === "you" && (
                <text x={actor.x} y={actor.y + 30 * actor.size}>
                  {t("sceneYou")}
                </text>
              )}
            </g>
          ))}
        </g>
      )}

      <g aria-hidden="true" className="scene-label">
        {!still &&
          !overlay &&
          model.labels.map((label) => (
            <text key={label.id}>
              <textPath href={`#${label.id}`} startOffset="50%">
                {label.text}
              </textPath>
            </text>
          ))}
      </g>

      {/* Teeth stay above painted bike space, other markings and decorative traffic in both views. */}
      <g aria-hidden="true">
        {model.marks
          .filter((mark) => mark.type === "teeth")
          .map((mark, i) => (
            <g key={i} {...hot(mark.part)}>
              <Marking mark={mark} scale={model.scale} />
            </g>
          ))}
      </g>

      {!still && showAnnotations && annotation === "priority" && (
        <g aria-hidden="true" className="scene-order">
          {model.order.map((mark, i) => (
            <g key={i}>
              <circle cx={mark.x} cy={mark.y} r={11} />
              <text x={mark.x} y={mark.y}>
                {mark.n}
              </text>
            </g>
          ))}
        </g>
      )}

      {!still &&
        showAnnotations &&
        annotation === "markings" &&
        model.badges.map((badge) => (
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
        ))}
    </svg>
  );
}
