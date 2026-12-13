import type { Metadata } from "next";
import type { SeoEntry } from "@/content/seo";
import { publicPath, robotsFor, siteUrl } from "@/lib/site";

const ogImage = "/brand/og-1200x630.png";

/** [to confirm] stays in the source file. It must not be rendered into meta tags. */
function publicCopy(value: string) {
  return value.replace(/\s*\[to confirm\]/g, "");
}

export function pageMetadata(entry: SeoEntry, path: string): Metadata {
  const base = siteUrl();
  const url = `${base}${publicPath(path)}`;
  const title = publicCopy(entry.title);
  const description = publicCopy(entry.description);
  const ogTitle = publicCopy(entry.ogTitle);
  const ogDescription = publicCopy(entry.ogDescription);
  return {
    metadataBase: new URL(base),
    title,
    description,
    alternates: { canonical: url },
    robots: robotsFor(entry),
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: "Yatra Incense",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          alt: "Yatra logo on a warm cream ground",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}
