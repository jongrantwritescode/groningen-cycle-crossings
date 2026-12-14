import { describe, expect, it } from "vitest";
import { parseAddresses } from "@/lib/address-search";

describe("Address route endpoints", () => {
  it("converts PDOK longitude latitude into the planner's latitude,longitude endpoint", () => {
    expect(
      parseAddresses({
        response: {
          docs: [
            {
              id: "address",
              weergavenaam: "Sint Jansstraat 4, Groningen",
              centroide_ll: "POINT(6.57079049 53.21977555)",
            },
          ],
        },
      }),
    ).toEqual([{ id: "address", label: "Sint Jansstraat 4, Groningen", spot: "53.21978,6.57079" }]);
  });
  it("does not turn malformed or out-of-area results into route endpoints", () => {
    expect(
      parseAddresses({
        response: { docs: [null, { id: "bad", weergavenaam: "Bad", centroide_ll: "POINT(0 0)" }] },
      }),
    ).toEqual([]);
    expect(parseAddresses(null)).toEqual([]);
  });
});
