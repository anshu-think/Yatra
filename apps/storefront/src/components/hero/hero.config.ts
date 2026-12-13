/** Timing is config. A shorter clip only needs new files and a new clipDurationMs. */
export const heroTiming = {
  clipDurationMs: 2500,
  crossfadeMs: 700,
  reducedCrossfadeMs: 0,
  stillWaitMs: 800,
} as const;

const STILL_WIDTHS = [640, 1080, 1600, 2720] as const;

export type HeroStill = {
  alt: string;
  width: number;
  height: number;
  /** Mid-size WebP used as the img fallback and as the clip poster. */
  src: string;
  /** Mid-size AVIF used as the LCP preload href. */
  preloadSrc: string;
  avif: string;
  webp: string;
};

function still(file: string, alt: string): HeroStill {
  return {
    alt,
    width: 2720,
    height: 1530,
    src: `/hero/${file}-1600.webp`,
    preloadSrc: `/hero/${file}-1600.avif`,
    avif: STILL_WIDTHS.map((width) => `/hero/${file}-${width}.avif ${width}w`).join(", "),
    webp: STILL_WIDTHS.map((width) => `/hero/${file}-${width}.webp ${width}w`).join(", "),
  };
}

export type SceneId =
  | "opening"
  | "ram-niwas"
  | "parvath-buti"
  | "vrindavan-kunj"
  | "kashi-ghat";

export type HeroScene = {
  id: SceneId;
  /** Collection scenes are 1-4. Opening is not one of the four. */
  collectionIndex: number | null;
  name: string;
  plateLabel: string;
  chip: string;
  notes: string;
  /** Start your Yatra destination. Canonical listing paths, not /shop. */
  href: string;
  still: HeroStill;
  /** Sniff clips S0–S4 are not supplied yet. Leave these empty. */
  clipMp4: string;
  clipWebm: string;
};

export const HERO_SCENES: HeroScene[] = [
  {
    id: "opening",
    collectionIndex: null,
    name: "Opening",
    plateLabel: "PLACEHOLDER: Opening",
    chip: "PLACEHOLDER: Opening scene label to confirm",
    notes: "",
    href: "/products",
    still: still(
      "p0",
      "A woman in a blue saree holds a lit incense stick beside oil lamps and a brass murti."
    ),
    clipMp4: "",
    clipWebm: "",
  },
  {
    id: "ram-niwas",
    collectionIndex: 1,
    name: "Ram Niwas",
    plateLabel: "PLACEHOLDER: Ram Niwas",
    chip: "Scene 1 of 4: Ram Niwas",
    notes: "PLACEHOLDER: Notes to confirm vs formulation",
    href: "/products#ram-niwas",
    still: still(
      "h1",
      "A woman in a blue saree holds a lit incense stick in a garden, with a small stone temple beyond."
    ),
    clipMp4: "",
    clipWebm: "",
  },
  {
    id: "parvath-buti",
    collectionIndex: 2,
    name: "Parvath Buti",
    plateLabel: "PLACEHOLDER: Parvath Buti",
    chip: "Scene 2 of 4: Parvath Buti",
    notes: "PLACEHOLDER: Notes to confirm vs formulation",
    href: "/products#parvath-buti",
    still: still(
      "h2",
      "A woman in a blue saree holds a lit incense stick on a rocky slope, with snow peaks behind her."
    ),
    clipMp4: "",
    clipWebm: "",
  },
  {
    id: "vrindavan-kunj",
    collectionIndex: 3,
    name: "Vrindavan Kunj",
    plateLabel: "PLACEHOLDER: Vrindavan Kunj",
    chip: "Scene 3 of 4: Vrindavan Kunj",
    notes: "PLACEHOLDER: Notes to confirm vs formulation",
    href: "/products#vrindavan-kunj",
    still: still(
      "h3",
      "A woman in a blue saree holds a lit incense stick beside a river, under a fruiting tree."
    ),
    clipMp4: "",
    clipWebm: "",
  },
  {
    id: "kashi-ghat",
    collectionIndex: 4,
    name: "Kashi Ghat",
    plateLabel: "PLACEHOLDER: Kashi Ghat",
    chip: "Scene 4 of 4: Kashi Ghat",
    notes: "PLACEHOLDER: Notes to confirm vs formulation",
    href: "/products#kashi-ghat",
    still: still(
      "h4",
      "A woman in a blue saree holds a lit incense stick on stone steps beside a river and temples."
    ),
    clipMp4: "",
    clipWebm: "",
  },
];

export const EXPLORE_HREF = "/products";

/** Opening still (P0). Preloaded from the server page because it is the LCP image. */
export const openingStill = HERO_SCENES[0].still;

export function sceneById(id: SceneId) {
  return HERO_SCENES.find((scene) => scene.id === id) ?? HERO_SCENES[0];
}

export function sceneIndex(id: SceneId) {
  return HERO_SCENES.findIndex((scene) => scene.id === id);
}
