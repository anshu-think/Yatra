import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yatra Incense",
    short_name: "Yatra",
    description: "Begin your Yatra today",
    start_url: "/",
    display: "standalone",
    background_color: "#F4ECDD",
    theme_color: "#F4ECDD",
    lang: "en-IN",
    icons: [
      {
        src: "/brand/logo/yatra_mark_on_cream_16px.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        src: "/brand/logo/yatra_mark_on_cream_32px.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
