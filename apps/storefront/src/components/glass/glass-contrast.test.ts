import { describe, expect, it } from "vitest";
import {
  CREAM,
  GLASS_ALPHA,
  INK,
  MIN_LABEL_CONTRAST,
  blendOver,
  contrastRatio,
  cssGlassOverBlack,
  failingGlassLevel,
} from "./glass-contrast";

describe("glass label contrast", () => {
  it("keeps the CSS cream layer above 4.5 even over black", () => {
    expect(cssGlassOverBlack()).toBeGreaterThanOrEqual(MIN_LABEL_CONTRAST);
    expect(contrastRatio(INK, CREAM)).toBeGreaterThan(cssGlassOverBlack());
  });

  it("steps a failing instance from WebGL to CSS, then to solid", () => {
    expect(failingGlassLevel("webgl")).toBe("css");
    const thin = blendOver([CREAM[0], CREAM[1], CREAM[2], 0.2], [0, 0, 0]);
    expect(contrastRatio(INK, thin)).toBeLessThan(MIN_LABEL_CONTRAST);
    expect(GLASS_ALPHA).toBeGreaterThan(0.2);
    expect(failingGlassLevel("css")).toBe("solid");
  });
});
