/** safe-url - Lets a link built from data through only when it opens a web page. */

const WEB_SCHEMES = new Set(["https:", "http:"]);

/** The URL when its scheme is https: or http:, else undefined, so that a `javascript:` URL never reaches an `href`. */
export function safeExternalHref(url: string): string | undefined {
  try {
    return WEB_SCHEMES.has(new URL(url).protocol) ? url : undefined;
  } catch {
    return undefined;
  }
}
