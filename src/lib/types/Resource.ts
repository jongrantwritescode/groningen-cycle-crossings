/** Outside material listed on the Resources tab. Fietswijs is not affiliated with any of it. */
export type Resource = {
  /** stable key for the translated text */
  id: string;
  title: string;
  /** the original title, when the material is Dutch */
  dutch?: string;
  description: string;
  /** who made the material */
  publisher: string;
  /** whose website serves the link, when that is not the publisher */
  host?: string;
  /** e.g. "PDF, 52 pages, about 10 MB" */
  format: string;
  /** the link's words, e.g. "Open the brochure" */
  action: string;
  url: string;
};
