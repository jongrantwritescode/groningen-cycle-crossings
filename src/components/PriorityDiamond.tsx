import { cn } from "@/lib/utils";

/** The yellow priority-road diamond: marks the step counter and the "Remember" boxes. */
export function PriorityDiamond({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M12 1.5 22.5 12 12 22.5 1.5 12z" className="fill-card stroke-foreground" />
      <path d="M12 5 19 12 12 19 5 12z" className="fill-secondary" />
    </svg>
  );
}
