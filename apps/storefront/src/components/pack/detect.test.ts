import { describe, expect, it } from "vitest";
import { detectPackTier } from "./detect";

const base = {
  reducedMotion: false,
  webgl: true,
  viewportWidth: 1280,
  hardwareConcurrency: 8,
  deviceMemory: 8,
  coarsePointer: false,
};

describe("detectPackTier", () => {
  it("prefers reduced motion over every other signal", () => {
    expect(detectPackTier({ ...base, reducedMotion: true, webgl: false })).toBe(
      "static-reduced-motion"
    );
  });

  it("falls back when WebGL is missing", () => {
    expect(detectPackTier({ ...base, webgl: false })).toBe("static-no-webgl");
  });

  it("stays static on a slow network", () => {
    expect(detectPackTier({ ...base, saveData: true })).toBe("static-slow-network");
  });

  it("uses the lite tier on a narrow viewport", () => {
    expect(detectPackTier({ ...base, viewportWidth: 390 })).toBe("3d-lite");
  });

  it("uses the full tier on a wide desktop", () => {
    expect(detectPackTier(base)).toBe("3d-full");
  });
});
