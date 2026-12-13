export type PackMode =
  | "static-ssr"
  | "static-reduced-motion"
  | "static-no-webgl"
  | "static-slow-network"
  | "static-error"
  | "3d-lite"
  | "3d-full";

export type DetectInput = {
  reducedMotion: boolean;
  webgl: boolean;
  saveData?: boolean;
  effectiveType?: string;
  viewportWidth: number;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  coarsePointer?: boolean;
};

export function detectPackTier(input: DetectInput): PackMode {
  if (input.reducedMotion) return "static-reduced-motion";
  if (!input.webgl) return "static-no-webgl";
  const slow =
    input.saveData === true ||
    input.effectiveType === "slow-2g" ||
    input.effectiveType === "2g";
  if (slow) return "static-slow-network";
  const lite =
    input.viewportWidth < 768 ||
    (input.coarsePointer === true && (input.deviceMemory ?? 8) <= 4) ||
    (input.hardwareConcurrency ?? 8) <= 4;
  if (lite) return "3d-lite";
  return "3d-full";
}

export function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}
