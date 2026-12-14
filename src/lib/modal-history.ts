export type ModalEntry = { type: "detail" | "gallery"; id: string };
type ModalAction = { type: "open"; modal: ModalEntry } | { type: "back" } | { type: "close" };

/** Only visited pop-ups are Back destinations; an empty history returns to the screen. */
export function modalHistory(history: ModalEntry[], action: ModalAction): ModalEntry[] {
  if (action.type === "close") return [];
  if (action.type === "back") return history.slice(0, -1);
  return [...history, action.modal];
}
