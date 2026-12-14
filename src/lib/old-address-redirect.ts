/** old-address-redirect - Sends visitors of the old Lovable address to the same page on fiets-wijs.nl. */

/** The address where Lovable publishes its copy of the site. Lovable's editor previews use other addresses. */
export const OLD_HOST = "groningen-cycle-crossings.lovable.app";
/** The site's own address. */
export const SITE_ORIGIN = "https://fiets-wijs.nl";
/** HTTP status for a page that has moved for good. */
const MOVED_PERMANENTLY = 301;
/** A proxy in front of the server may put the address that the visitor asked for in this header. */
const FORWARDED_HOST_HEADER = "x-forwarded-host";

/** The first host name in a forwarded-host header, without a port. */
function firstForwardedHost(header: string): string {
  const [first = ""] = header.split(",");
  const [host = ""] = first.trim().split(":");
  return host;
}

function requestedHosts(request: Request): string[] {
  const hosts = [new URL(request.url).hostname];
  const forwarded = request.headers.get(FORWARDED_HOST_HEADER);
  if (forwarded) hosts.push(firstForwardedHost(forwarded));
  return hosts.map((host) => host.toLowerCase());
}

/** A permanent redirect to fiets-wijs.nl for a request to the old Lovable address, or null for any other request. */
export function oldAddressRedirect(request: Request): Response | null {
  if (!requestedHosts(request).includes(OLD_HOST)) return null;
  const url = new URL(request.url);
  return new Response(null, {
    status: MOVED_PERMANENTLY,
    headers: { location: `${SITE_ORIGIN}${url.pathname}${url.search}` },
  });
}
