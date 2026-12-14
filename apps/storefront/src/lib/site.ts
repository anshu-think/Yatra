/** Listing identity is /products. /shop only redirects and must not appear in canonicals. */
export function publicPath(path: string) {
  if (path === "/shop" || path.startsWith("/shop/") || path.startsWith("/shop?")) {
    return "/products";
  }
  return path;
}

/** Placeholder origin until a real domain is set. Never fall back to localhost. */
const PLACEHOLDER_SITE_URL = "https://yatra.example";

export function siteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL || PLACEHOLDER_SITE_URL;
  return value.replace(/\/$/, "");
}

/** Test runs stay out of the index until this flag is exactly "true". */
export function allowIndex() {
  return process.env.NEXT_PUBLIC_ALLOW_INDEX === "true";
}

/** Response header matching robots.txt and the meta robots tag. */
export function robotsTagValue(): "noindex, nofollow" | null {
  return allowIndex() ? null : "noindex, nofollow";
}

export function robotsFor(entry: { robots?: "noindex-follow" }) {
  if (entry.robots === "noindex-follow") {
    return { index: false, follow: true };
  }
  if (!allowIndex()) {
    return { index: false, follow: false };
  }
  return { index: true, follow: true };
}
