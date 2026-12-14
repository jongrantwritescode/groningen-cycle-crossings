import { act, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { GroningenMap } from "@/components/GroningenMap";

import type { MapPin } from "@/components/GroningenMap";

vi.mock("@/lib/maps-loader", () => ({
  loadMaps: () => Promise.resolve(),
  onMapsRefused: () => () => {},
}));

const fitBounds = vi.fn();
const createMap = vi.fn();
const pins: MapPin[] = [
  { id: "a", lat: 53.21, lng: 6.56, title: "A", tone: "plain", size: "small" },
  { id: "b", lat: 53.22, lng: 6.57, title: "B", tone: "plain", size: "small" },
];

function installMaps() {
  vi.stubGlobal("google", {
    maps: {
      Map: class {
        constructor() {
          createMap();
        }
        addListener() {}
        fitBounds = fitBounds;
      },
      LatLngBounds: class {
        extend() {}
        getCenter() {
          return { lat: 53.215, lng: 6.565 };
        }
      },
      Marker: class {
        addListener() {}
        setMap() {}
        setIcon() {}
      },
      SymbolPath: { CIRCLE: 0 },
    },
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("Full-map zoom", () => {
  it("does not fit all dots when opening Explore directly", async () => {
    installMaps();
    render(
      <GroningenMap
        pins={pins}
        frame="explore"
        autoFit={false}
        visited={new Set()}
        onSelect={() => {}}
      />,
    );
    await waitFor(() => expect(createMap).toHaveBeenCalledOnce());
    expect(fitBounds).not.toHaveBeenCalled();
  });

  it("keeps the existing map view when entering Explore and filtering", async () => {
    installMaps();
    const shared = { visited: new Set<string>(), onSelect: () => {} };
    const { rerender } = render(<GroningenMap {...shared} pins={pins} frame="steps" />);
    await waitFor(() => expect(fitBounds).toHaveBeenCalledOnce());
    await act(async () => {
      rerender(<GroningenMap {...shared} pins={[...pins]} frame="explore" autoFit={false} />);
    });
    await act(async () => {
      rerender(
        <GroningenMap {...shared} pins={pins.slice(0, 1)} frame="explore" autoFit={false} />,
      );
    });
    expect(fitBounds).toHaveBeenCalledOnce();
    expect(createMap).toHaveBeenCalledOnce();
    await act(async () => {
      rerender(<GroningenMap {...shared} pins={pins} frame="steps" />);
    });
    expect(fitBounds).toHaveBeenCalledTimes(2);
    expect(createMap).toHaveBeenCalledOnce();
  });
});
