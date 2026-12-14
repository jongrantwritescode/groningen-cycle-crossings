import type { ModalEntry } from "./types/ModalEntry";
import type { ModalAction } from "./types/ModalAction";

export type { ModalEntry } from "./types/ModalEntry";

/** Only visited pop-ups are Back destinations; an empty history returns to the screen. */
export function modalHistory(history: ModalEntry[], action: ModalAction): ModalEntry[] {
  if (action.type === "close") return [];
  if (action.type === "back") return history.slice(0, -1);
  return [...history, action.modal];
}
