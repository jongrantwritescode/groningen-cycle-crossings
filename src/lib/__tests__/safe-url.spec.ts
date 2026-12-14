import { describe, expect, it } from "vitest";

import { safeExternalHref } from "@/lib/safe-url";

describe("When a link is built from data", () => {
  it("should keep an https URL", () => {
    expect(safeExternalHref("https://iwcn.nl/about-us/")).toBe("https://iwcn.nl/about-us/");
  });

  it("should keep an http URL", () => {
    expect(safeExternalHref("http://example.org/")).toBe("http://example.org/");
  });

  it("should drop a javascript URL", () => {
    expect(safeExternalHref("javascript:alert(1)")).toBeUndefined();
  });

  it("should drop text that is not a URL", () => {
    expect(safeExternalHref("not a url")).toBeUndefined();
  });
});
