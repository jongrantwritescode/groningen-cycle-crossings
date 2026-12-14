import type { JunctionSummary } from "./JunctionSummary";
import type { LessonLink } from "./LessonLink";

/**
 * One of the six guided steps: a rule taught on a real Groningen junction. The drawing is generated
 * from that junction's street data, so it matches the map and street view of the same spot.
 */
export type Lesson = {
  id: string;
  /** The real junction this step is drawn from (a row of the generated junction data). */
  junction: JunctionSummary;
  title: string;
  dutch: string;
  intro: string;
  /** Who goes first, strictly in order of priority. */
  order: string[];
  /**
   * Where each entry of `order` sits in the drawing, in metres from the junction centre
   * (x east, y south); entry 0 holds the spots for whoever goes first.
   */
  spots: [number, number][][];
  takeaway: string;
  /** The explainer card that opens before the junction: what the thing looks like. */
  looks: string;
  /** what it is for */
  purpose: string;
  /** a tip for remembering it */
  tip: string;
  /** what the example sketch shows, for people who can't see it */
  sketchAlt: string;
  /** Wikipedia articles to read more, each checked to load and to be about the topic */
  links: LessonLink[];
};
