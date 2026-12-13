import { publicPath, siteUrl } from "@/lib/site";
import { TAGLINE } from "@/content/seo";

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
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${url}${publicPath(item.path)}`,
    })),
  };
}

export function productJsonLd(input: {
  name: string;
  description: string;
  slug: string;
  price: number;
  availability: "InStock" | "OutOfStock";
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    brand: { "@type": "Brand", name: "Yatra" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: input.price.toFixed(2),
      availability: `https://schema.org/${input.availability}`,
      url: `${siteUrl()}/products/${input.slug}`,
    },
  };
}
