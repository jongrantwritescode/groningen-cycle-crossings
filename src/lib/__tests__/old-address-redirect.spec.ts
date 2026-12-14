import { describe, expect, it } from "vitest";
import { OLD_HOST, SITE_ORIGIN, oldAddressRedirect } from "@/lib/old-address-redirect";

/** old-address-redirect.spec - Checks that only the old Lovable address is sent to fiets-wijs.nl. */

const MOVED_PERMANENTLY = 301;

function requestFor(url: string, headers: Record<string, string> = {}): Request {
  return new Request(url, { headers });
}

describe("Redirect from the old Lovable address", () => {
  it("sends the home page to fiets-wijs.nl for good", () => {
    const response = oldAddressRedirect(requestFor(`https://${OLD_HOST}/`));
    expect(response?.status).toBe(MOVED_PERMANENTLY);
    expect(response?.headers.get("location")).toBe(`${SITE_ORIGIN}/`);
  });

  it("keeps the path and the query string", () => {
    const response = oldAddressRedirect(
      requestFor(`https://${OLD_HOST}/plan?from=53.21,6.56&to=jn-12`),
    );
    expect(response?.headers.get("location")).toBe(`${SITE_ORIGIN}/plan?from=53.21,6.56&to=jn-12`);
  });

  it("redirects when a proxy passes the old address in x-forwarded-host", () => {
    const response = oldAddressRedirect(
      requestFor("https://internal.example/resources", { "x-forwarded-host": OLD_HOST }),
    );
    expect(response?.headers.get("location")).toBe(`${SITE_ORIGIN}/resources`);
  });

  it.each([
    "https://fiets-wijs.nl/",
    "https://www.fiets-wijs.nl/plan",
    "https://id-preview--1234abcd.lovable.app/",
    "https://groningen-cycle-crossings.lovableproject.com/",
    "http://localhost:3000/",
  ])("serves %s as before", (url) => {
    expect(oldAddressRedirect(requestFor(url))).toBeNull();
  });
});
