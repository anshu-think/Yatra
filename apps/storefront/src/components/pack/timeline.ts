export type PackPose = {
  yaw: number;
  pitch: number;
  lid: number;
  rise: number;
  camDist: number;
  camTargetY: number;
  caption: 1 | 2 | 3 | 4;
};

type Ease = "linear" | "easeInOutCubic" | "easeOutCubic";

type Range = {
  from: number;
  to: number;
  yaw: [number, number];
  pitch: [number, number];
  lid: [number, number];
  rise: [number, number];
  camDist: [number, number];
  ease: Ease;
};

/** Spec section heights. The tall pin is applied only after 3D is ready. */
export const SECTION_SVH = { full: 400, lite: 300 } as const;

const RANGES: Range[] = [
  { from: 0, to: 0.15, yaw: [-25, -12], pitch: [18, 16], lid: [0, 0], rise: [0, 0], camDist: [5.2, 4.6], ease: "linear" },
  { from: 0.15, to: 0.3, yaw: [-12, -8], pitch: [16, 22], lid: [0, 0], rise: [0, 0], camDist: [4.6, 4.6], ease: "linear" },
  { from: 0.3, to: 0.6, yaw: [-8, -6], pitch: [22, 32], lid: [0, 105], rise: [0, 0], camDist: [4.6, 4.3], ease: "easeInOutCubic" },
  { from: 0.6, to: 0.82, yaw: [-6, -6], pitch: [32, 28], lid: [105, 105], rise: [0, 28], camDist: [4.3, 4.3], ease: "easeOutCubic" },
  { from: 0.82, to: 1, yaw: [-6, -6], pitch: [28, 28], lid: [105, 105], rise: [28, 28], camDist: [4.3, 4.2], ease: "linear" },
];

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function applyEase(t: number, ease: Ease) {
  if (ease === "easeInOutCubic") {
    return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  }
  if (ease === "easeOutCubic") return 1 - (1 - t) ** 3;
  return t;
}

function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

export function getPackPose(progress: number): PackPose {
  const p = clamp(progress);
  const range =
    RANGES.find((item, index) =>
      index === RANGES.length - 1 ? p >= item.from && p <= item.to : p >= item.from && p < item.to
    ) ?? RANGES[RANGES.length - 1];
  const span = range.to - range.from;
  const local = span === 0 ? 1 : (p - range.from) / span;
  const t = applyEase(clamp(local), range.ease);
  const caption: PackPose["caption"] = p < 0.25 ? 1 : p < 0.55 ? 2 : p < 0.8 ? 3 : 4;
  return {
    yaw: lerp(range.yaw[0], range.yaw[1], t),
    pitch: lerp(range.pitch[0], range.pitch[1], t),
    lid: lerp(range.lid[0], range.lid[1], t),
    rise: lerp(range.rise[0], range.rise[1], t),
    camDist: lerp(range.camDist[0], range.camDist[1], t),
    camTargetY: 0,
    caption,
  };
}

export const CAPTIONS = [
  "PLACEHOLDER: A pack made to be opened.",
  "PLACEHOLDER: Every detail printed with care. Real copy to confirm.",
  "PLACEHOLDER: What is inside, listed plainly. Real ingredient list to confirm.",
  "PLACEHOLDER: Ready when you are.",
] as const;
