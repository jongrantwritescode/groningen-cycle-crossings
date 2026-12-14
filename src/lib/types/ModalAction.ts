import type { ModalEntry } from "./ModalEntry";

export type ModalAction =
  { type: "open"; modal: ModalEntry } | { type: "back" } | { type: "close" };
