import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useVisitedProgress } from "@/hooks/use-visited-progress";
import { loadProgress, parseProgress, PROGRESS_KEY, recordVisits } from "@/lib/visited-progress";

beforeEach(() => window.localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Local learning progress", () => {
  it("restores completed steps and explored stops without overwriting them at startup", async () => {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(["sharkteeth", "junction-a"]));
    const write = vi.spyOn(Storage.prototype, "setItem");
    const { result } = renderHook(() => useVisitedProgress());
    await waitFor(() => expect([...result.current.visited]).toEqual(["sharkteeth", "junction-a"]));
    expect(write).not.toHaveBeenCalled();
  });

  it("keeps visits from different pages and deduplicates repeat explorations", () => {
    expect(recordVisits(["sharkteeth", "junction-a"])).toBe(true);
    expect(recordVisits(["junction-b", "junction-a"])).toBe(true);
    expect([...loadProgress()]).toEqual(["sharkteeth", "junction-a", "junction-b"]);
  });

  it("updates an open progress view when a junction is explored elsewhere", async () => {
    const { result } = renderHook(() => useVisitedProgress());
    act(() => {
      recordVisits(["junction-b"]);
    });
    await waitFor(() => expect(result.current.visited.has("junction-b")).toBe(true));
  });

  it("handles corrupt local data without breaking the page", () => {
    expect([...parseProgress("not json")]).toEqual([]);
    expect([...parseProgress('["equal", 2, null, "equal", ""]')]).toEqual(["equal"]);
    expect([...parseProgress('{"visited": "wrong shape"}')]).toEqual([]);
  });

  it("keeps current-page progress and reports when the browser refuses saving", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage blocked");
    });
    const { result } = renderHook(() => useVisitedProgress());
    act(() => result.current.visit("equal"));
    expect(result.current.visited.has("equal")).toBe(true);
    expect(result.current.saveFailed).toBe(true);
  });
});
