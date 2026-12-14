import type { JunctionSummary } from "./JunctionSummary";

/** A "See more" pop-up: six still pictures of real junctions, calmest layout first. */
export type Gallery = {
  /** "main" or a lesson id; its translated text is keyed by this */
  id: string;
  title: string;
  description: string;
  items: { junction: JunctionSummary; level?: string }[];
};
