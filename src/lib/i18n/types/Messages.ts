import type { en, ui } from "../en";

export type Messages = {
  ui: Record<keyof typeof ui, string>;
  parts: typeof en.parts;
  kinds: typeof en.kinds;
  lessons: typeof en.lessons;
  galleries: typeof en.galleries;
  resources: typeof en.resources;
};
