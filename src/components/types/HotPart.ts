import type { PartId } from "@/lib/rules";

/** The props that make one part of a drawing hoverable and clickable, or none when it is not. */
export type HotPart = (part: PartId) => {
  className?: string;
  onMouseEnter?: () => void;
  onClick?: () => void;
};
