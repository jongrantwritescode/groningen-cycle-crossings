import { act, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { GroningenMap } from "@/components/GroningenMap";
import { CITY_CENTRE } from "@/lib/geo";

import type { MapPin } from "@/components/GroningenMap";

const fitBounds = vi.fn();
const createMap = vi.fn();

// just enough of Leaflet for GroningenMap: a map that counts how often it is made and framed
function layer() {
  const made = {
    addTo: () => made,
    on: () => made,
    remove: () => made,
    bindTooltip: () => made,
    setStyle: () => made,
  };
  return made;
}

const fakeLeaflet = {
  map: (_el: unknown, options: unknown) => {
    createMap(options);
    const map = {
      on: () => map,
      remove: () => map,
      fitBounds,
      getZoom: () => 13,
      invalidateSize: () => map,
      createPane: () => ({ style: {} }),
      attributionControl: {
        setPrefix: () => {},
        addAttribution: () => {},
        removeAttribution: () => {},
      },
    };
    return map;
  },
  latLngBounds: () => ({ getCenter: () => ({ lat: 53.215, lng: 6.565 }) }),
  control: { zoom: () => layer() },
  tileLayer: () => layer(),
  canvas: () => ({}),
  circleMarker: () => layer(),
  marker: () => layer(),
  divIcon: () => ({}),
  polyline: () => layer(),
};

vi.mock("@/lib/base-map", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/base-map")>()),
  loadLeaflet: () => Promise.resolve(fakeLeaflet),
}));

const pins: MapPin[] = [
  { id: "a", lat: 53.21, lng: 6.56, title: "A", tone: "plain", size: "small" },
  { id: "b", lat: 53.22, lng: 6.57, title: "B", tone: "plain", size: "small" },
];

afterEach(() => {
  vi.clearAllMocks();
});

/** The zoom that the planning map has always opened on. */
const PLANNING_ZOOM = 13;

describe("Full-map zoom", () => {
  it("opens on the planning view, however its pins are spread", async () => {
    render(
      <GroningenMap
        pins={pins}
        frame="steps"
        autoFit={false}
        visited={new Set()}
        onSelect={() => {}}
      />,
    );
    await waitFor(() => expect(createMap).toHaveBeenCalledOnce());
    expect(createMap).toHaveBeenCalledWith(
      expect.objectContaining({ center: CITY_CENTRE, zoom: PLANNING_ZOOM }),
    );
    expect(fitBounds).not.toHaveBeenCalled();
  });

  it("does not fit all dots when opening Explore directly", async () => {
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
