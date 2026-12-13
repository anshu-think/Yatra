import type { MetadataRoute } from "next";
import { collections } from "@/content/catalogue";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();
  // /products is the canonical listing URL. /shop is a 308 redirect and is not listed.
  const staticPaths = [
    "/",
    "/products",
    "/ingredients",
    "/burning-and-safety",
    "/story",
    "/faq-contact",
    "/shipping-returns",
    "/legal",
  ];
  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
  }));
  for (const collection of collections) {
    entries.push({
      url: `${base}/collections/${collection.slug}`,
      lastModified: now,
    });
    entries.push({
      url: `${base}/products/${collection.product.slug}`,
      lastModified: now,
    });
  }
  return entries;
}
