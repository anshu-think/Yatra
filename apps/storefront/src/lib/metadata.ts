import type { Metadata } from "next";
import type { SeoEntry } from "@/content/seo";
import { publicPath, robotsFor, siteUrl } from "@/lib/site";

const ogImage = "/brand/logo/yatra_mark_on_cream.png";

export function pageMetadata(entry: SeoEntry, path: string): Metadata {
  const base = siteUrl();
  const url = `${base}${publicPath(path)}`;
  return {
    metadataBase: new URL(base),
    title: entry.title,
    description: entry.description,
    alternates: { canonical: url },
    robots: robotsFor(entry),
    openGraph: {
      title: entry.ogTitle,
      description: entry.ogDescription,
      url,
      siteName: "Yatra Incense",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          alt: "Yatra logo, a curled mark and a leaf, on a warm cream ground",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.ogTitle,
      description: entry.ogDescription,
      images: [ogImage],
    },
  };
}
