import type { ModalAction } from "./types/ModalAction";
import type { ModalEntry } from "./types/ModalEntry";

export type { ModalEntry } from "./types/ModalEntry";

/** modal-history - The stack of pop-ups that the visitor opened, which Back walks down. */
export const MODAL_ACTION = {
  open: "open",
  back: "back",
  close: "close",
} as const satisfies Record<ModalAction["type"], ModalAction["type"]>;

export const MODAL_TYPE = {
  /** a step's explainer card, which opens before the step's real junction */
  explainer: "explainer",
  detail: "detail",
  gallery: "gallery",
} as const satisfies Record<ModalEntry["type"], ModalEntry["type"]>;

/** Only visited pop-ups are Back destinations; an empty history returns to the screen. */
export function modalHistory(history: ModalEntry[], action: ModalAction): ModalEntry[] {
  if (action.type === MODAL_ACTION.close) return [];
  if (action.type === MODAL_ACTION.back) return history.slice(0, -1);
  return [...history, action.modal];
}

/** The id of the pop-up on top of the history when it is of this type, or null. */
export function topIdOfType(history: ModalEntry[], type: ModalEntry["type"]): string | null {
  const top = history.at(-1);
  return top?.type === type ? top.id : null;
}
