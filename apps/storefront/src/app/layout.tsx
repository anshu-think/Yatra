import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/ui/Footer";
import { Header } from "@/components/ui/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd } from "@/lib/jsonld";
import { GlassMode } from "@/components/glass/GlassMode";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Yatra Incense Sticks | Agarbatti Online in India",
    template: "%s",
  },
  description:
    "Yatra makes agarbatti in four collections, each drawn from a place in the Ramayan, the Himalayas, Vrindavan and Kashi. Begin your Yatra today.",
  applicationName: "Yatra Incense",
  icons: {
    icon: [
      { url: "/brand/logo/yatra_mark_on_cream_32px.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/logo/yatra_mark_on_cream_16px.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#F4ECDD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          href="/fonts/InstrumentSerif-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Geist-VariableFont_wght.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="banner" role="note">
          TEST RUN: placeholder content. No real products, no real payments.
        </div>
        <GlassMode />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
