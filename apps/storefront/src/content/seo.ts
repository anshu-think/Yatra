/**
 * Single SEO content file. Approved copy from the SEO brief.
 * [to confirm] marks are internal flags. Do not remove them until the client confirms the formula.
 * Research-only keywords are intentionally not stored here.
 */

/** Visible tagline and any share image that sets this sentence: Geist only, never Instrument Serif. */
export const TAGLINE = "Begin your Yatra today";
export const TAGLINE_FONT = "Geist";

export const SITE_NAME = "Yatra Incense";

export type SeoEntry = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  /** Cart and checkout are always noindex, follow. */
  robots?: "noindex-follow";
};

export const seo = {
  home: {
    title: "Yatra Incense Sticks | Agarbatti Online in India",
    description:
      "Yatra makes agarbatti in four collections, each drawn from a place in the Ramayan, the Himalayas, Vrindavan and Kashi. Begin your Yatra today.",
    ogTitle: "Yatra | Begin your Yatra today.",
    ogDescription:
      "Agarbatti in four collections, from the Ramayan to the Himalayas, Vrindavan and Kashi.",
  },
  ingredients: {
    title: "Yatra Ingredients | Sandalwood, Oud, Resin, Spices",
    description:
      "What goes into Yatra agarbatti: sandalwood, agarwood (oud), resin, clove, cinnamon bark and rose petals. Read the full list.",
    ogTitle: "What goes into Yatra agarbatti",
    ogDescription:
      "Sandalwood, agarwood (oud), resin, clove, cinnamon bark and rose petals. A plain list.",
  },
  collections: {
    "ram-niwas": {
      title: "Ram Niwas Incense Sticks | Ramayan Garden | Yatra",
      description:
        "Ram Niwas: agarbatti inspired by Ram's home and a Ramayan-style garden. Sandalwood, temple flowers, rose petals [to confirm]. Warm and steady.",
      ogTitle: "Ram Niwas | Yatra",
      ogDescription:
        "Incense inspired by Ram's home and a Ramayan-style garden. Warm, steady, devotional [to confirm].",
    },
    "parvath-buti": {
      title: "Parvath Buti Incense Sticks | Himalayan Herbs | Yatra",
      description:
        "Parvath Buti: agarbatti inspired by herbs Parvati gathered in the Himalayas. Agarwood (oud), clove, cinnamon bark [to confirm]. Cool and still.",
      ogTitle: "Parvath Buti | Yatra",
      ogDescription:
        "Incense inspired by the herbs Parvati gathered in the high Himalayas. Cool, grounded, still [to confirm].",
    },
    "vrindavan-kunj": {
      title: "Vrindavan Kunj Incense Sticks | Krishna's Grove | Yatra",
      description:
        "Vrindavan Kunj: agarbatti inspired by Krishna's grove by the Yamuna at dusk. Rose petals, cinnamon bark, resin [to confirm]. Light and tender.",
      ogTitle: "Vrindavan Kunj | Yatra",
      ogDescription:
        "Incense inspired by Krishna's grove by the Yamuna at dusk. Light, tender, joyful [to confirm].",
    },
    "kashi-ghat": {
      title: "Kashi Ghat Incense Sticks | River Steps | Yatra",
      description:
        "Kashi Ghat: agarbatti inspired by the river steps of Kashi before sunrise. Sandalwood, resin, agarwood (oud) [to confirm]. Quiet and deep.",
      ogTitle: "Kashi Ghat | Yatra",
      ogDescription:
        "Incense inspired by the river steps of Kashi before sunrise. Quiet, reflective, deep [to confirm].",
    },
  },
  cart: {
    title: "Your Cart | Yatra",
    description: "Review your Yatra agarbatti before checkout.",
    ogTitle: "Your Cart | Yatra",
    ogDescription: "Review your order.",
    robots: "noindex-follow",
  },
  checkout: {
    title: "Checkout | Yatra",
    description: "Complete your Yatra order.",
    ogTitle: "Checkout | Yatra",
    ogDescription: "Complete your Yatra order.",
    robots: "noindex-follow",
  },
} as const satisfies Record<string, SeoEntry | Record<string, SeoEntry>>;

export function productSeo(productName: string, collection: string): SeoEntry {
  return {
    title: `${productName} | ${collection} | Yatra`,
    description: `${productName} from the ${collection} collection by Yatra. Agarbatti sold online in India. Begin your Yatra today.`,
    ogTitle: `${productName} | ${collection}`,
    ogDescription: `${productName} from the ${collection} collection. Begin your Yatra today.`,
  };
}

/** Pages with no approved SEO copy yet. Titles stay obviously unfinished. */
export function placeholderSeo(page: string): SeoEntry {
  return {
    title: `PLACEHOLDER: ${page} | Yatra Incense (test run)`,
    description: `PLACEHOLDER: description for ${page} is not in the SEO copy yet.`,
    ogTitle: `PLACEHOLDER: ${page}`,
    ogDescription: "PLACEHOLDER: Open Graph description is not in the SEO copy yet.",
  };
}

export const TO_CONFIRM_MARKS = [
  "Ram Niwas meta: rose petals [to confirm]",
  "Parvath Buti meta: cinnamon bark [to confirm]",
  "Vrindavan Kunj meta: resin [to confirm]",
  "Kashi Ghat meta: agarwood (oud) [to confirm]",
  "Ram Niwas og:description: devotional [to confirm]",
  "Parvath Buti og:description: still [to confirm]",
  "Vrindavan Kunj og:description: joyful [to confirm]",
  "Kashi Ghat og:description: deep [to confirm]",
];
