import { act, renderHook } from "@testing-library/react";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { useOverlayPreferences } from "@/hooks/use-overlay-preferences";
import { loadOverlays, OVERLAY_KEY, parseOverlays, saveOverlay } from "@/lib/overlay-preferences";

beforeEach(() => window.localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Remembered overlay switches", () => {
  it("restores choices without overwriting stored settings on opening", () => {
    window.localStorage.setItem(OVERLAY_KEY, '{"annotations":false,"traffic":false}');
    const write = vi.spyOn(Storage.prototype, "setItem");
    const { result } = renderHook(() => useOverlayPreferences());
    expect(result.current.preferences).toEqual({ annotations: false, traffic: false });
    expect(write).not.toHaveBeenCalled();
  });
  it("keeps switches independent and restores them in the next modal", () => {
    const first = renderHook(() => useOverlayPreferences());
    act(() => first.result.current.change("traffic", false));
    expect(loadOverlays()).toEqual({ annotations: true, traffic: false });
    first.unmount();
    const next = renderHook(() => useOverlayPreferences());
    expect(next.result.current.preferences).toEqual({ annotations: true, traffic: false });
    act(() => next.result.current.change("annotations", false));
    expect(loadOverlays()).toEqual({ annotations: false, traffic: false });
  });
  it("syncs other open readers and browser-tab changes", () => {
    const { result } = renderHook(() => useOverlayPreferences());
    act(() => {
      saveOverlay("traffic", false);
    });
    expect(result.current.preferences.traffic).toBe(false);
    act(() => {
      window.localStorage.setItem(OVERLAY_KEY, '{"annotations":false,"traffic":true}');
      window.dispatchEvent(new StorageEvent("storage", { key: OVERLAY_KEY }));
    });
    expect(result.current.preferences).toEqual({ annotations: false, traffic: true });
  });
  it("defaults missing or invalid choices to on, preserving valid false values", () => {
    expect(parseOverlays("broken")).toEqual({ annotations: true, traffic: true });
    expect(parseOverlays('{"annotations":false,"traffic":"off"}')).toEqual({
      annotations: false,
      traffic: true,
    });
  });
  it("keeps the current choice usable and reports blocked storage", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    const { result } = renderHook(() => useOverlayPreferences());
    act(() => result.current.change("traffic", false));
    expect(result.current.preferences.traffic).toBe(false);
    expect(result.current.saveFailed).toBe(true);
  });
});
