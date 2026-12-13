import { publicPath, siteUrl } from "@/lib/site";
import { TAGLINE } from "@/content/seo";

/** Placeholder copy may live in source. It is not a structured-data claim. */
export function publicClaim(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed || /placeholder|to confirm/i.test(trimmed)) return undefined;
  return trimmed;
}

export function organizationJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Yatra Incense",
    url,
    slogan: TAGLINE,
    logo: `${url}/brand/logo/yatra_mark_on_cream.png`,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const url = siteUrl();
  const itemListElement = items.flatMap((item) => {
    const name = publicClaim(item.name);
    if (!name) return [];
    return [
      {
        "@type": "ListItem" as const,
        position: 0,
        name,
        item: `${url}${publicPath(item.path)}`,
      },
    ];
  });
  itemListElement.forEach((item, index) => {
    item.position = index + 1;
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}

export function productJsonLd(input: {
  name: string;
  description?: string;
  slug: string;
  sku?: string;
  /** A real pack shot, or the marked placeholder pack. Not a hero still. */
  imagePath: string;
}) {
  const origin = siteUrl();
  const name = publicClaim(input.name);
  const description = publicClaim(input.description);
  const sku = publicClaim(input.sku);
  // price, availability, priceValidUntil, shippingDetails and
  // hasMerchantReturnPolicy stay out until the client confirms real values.
  // Catalogue prices and placeholder SKUs are not claims.
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    ...(name ? { name } : {}),
    ...(description ? { description } : {}),
    image: [`${origin}${input.imagePath}`],
    ...(sku ? { sku } : {}),
    brand: { "@type": "Brand", name: "Yatra" },
    offers: {
      "@type": "Offer",
      url: `${origin}/products/${input.slug}`,
    },
  };
}
