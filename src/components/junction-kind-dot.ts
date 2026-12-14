import type { JunctionKind } from "@/lib/junctions";

/** junction-kind-dot - The colour class of the dot for each kind of junction, in legends and lists. */
export const kindDot: Record<JunctionKind, string> = {
  roundabout: "bg-(--kind-roundabout)",
  signals: "bg-(--kind-signals)",
  priority: "bg-(--kind-priority)",
  plain: "bg-(--kind-plain)",
};
