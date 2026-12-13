/** Timing is config. A shorter clip only needs new files and a new clipDurationMs. */
export const heroTiming = {
  clipDurationMs: 2500,
  crossfadeMs: 700,
  reducedCrossfadeMs: 0,
  stillWaitMs: 800,
} as const;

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
  /** Optional media. Empty until Content Studio delivers files. */
  still: string;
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
    still: "",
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
    still: "",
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
    still: "",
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
    still: "",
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
    still: "",
    clipMp4: "",
    clipWebm: "",
  },
];

export const EXPLORE_HREF = "/products";

export function sceneById(id: SceneId) {
  return HERO_SCENES.find((scene) => scene.id === id) ?? HERO_SCENES[0];
}

export function sceneIndex(id: SceneId) {
  return HERO_SCENES.findIndex((scene) => scene.id === id);
}
