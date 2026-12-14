import { describe, expect, it } from "vitest";
import { modalHistory } from "@/lib/modal-history";

import type { ModalEntry } from "@/lib/modal-history";

describe("Pop-up Back history", () => {
  it("returns to the screen after opening any lesson directly", () => {
    const history = modalHistory([], {
      type: "open",
      modal: { type: "detail", id: "fietsstraat" },
    });
    expect(modalHistory(history, { type: "back" })).toEqual([]);
  });
  it("returns to the actual previous lesson after Next", () => {
    const first: ModalEntry = { type: "detail", id: "equal" };
    const history = modalHistory([first], {
      type: "open",
      modal: { type: "detail", id: "allgreen" },
    });
    expect(modalHistory(history, { type: "back" })).toEqual([first]);
  });
  it("walks back from a junction through its gallery and originating lesson", () => {
    const lesson: ModalEntry = { type: "detail", id: "sharkteeth" };
    const gallery: ModalEntry = { type: "gallery", id: "sharkteeth" };
    const history = modalHistory([lesson, gallery], {
      type: "open",
      modal: { type: "detail", id: "junction" },
    });
    expect(modalHistory(history, { type: "back" })).toEqual([lesson, gallery]);
    expect(modalHistory([lesson, gallery], { type: "back" })).toEqual([lesson]);
  });
  it("returns from a step's real junction to its explainer card, then to the screen", () => {
    const explainer: ModalEntry = { type: "explainer", id: "sharkteeth" };
    const history = modalHistory([explainer], {
      type: "open",
      modal: { type: "detail", id: "sharkteeth" },
    });
    const back = modalHistory(history, { type: "back" });
    expect(back).toEqual([explainer]);
    expect(modalHistory(back, { type: "back" })).toEqual([]);
  });
  it("closes the whole chain without reopening an earlier pop-up", () => {
    expect(modalHistory([{ type: "gallery", id: "main" }], { type: "close" })).toEqual([]);
  });
});
