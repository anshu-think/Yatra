export const INK = [43, 29, 20] as const;
export const CREAM = [244, 236, 221] as const;
export const GLASS_ALPHA = 0.85;
export const MIN_LABEL_CONTRAST = 4.5;

function channel(value: number) {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function contrastRatio(fg: readonly number[], bg: readonly number[]) {
  const a = 0.2126 * channel(fg[0]) + 0.7152 * channel(fg[1]) + 0.0722 * channel(fg[2]);
  const b = 0.2126 * channel(bg[0]) + 0.7152 * channel(bg[1]) + 0.0722 * channel(bg[2]);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function blendOver(
  color: readonly [number, number, number, number],
  under: readonly [number, number, number],
): [number, number, number] {
  const alpha = color[3];
  return [
    color[0] * alpha + under[0] * (1 - alpha),
    color[1] * alpha + under[1] * (1 - alpha),
    color[2] * alpha + under[2] * (1 - alpha),
  ];
}

/**
 * Worst case for the CSS cream layer: 85% cream over black.
 * Black is darker than any hero frame, including during a clip or the crossfade.
 */
export function cssGlassOverBlack(fg: readonly number[] = INK) {
  return contrastRatio(fg, blendOver([CREAM[0], CREAM[1], CREAM[2], GLASS_ALPHA], [0, 0, 0]));
}

/** A failing WebGL instance steps down to CSS, then to solid if CSS also fails. */
export function failingGlassLevel(level: "css" | "webgl"): "css" | "solid" {
  if (level === "webgl" && cssGlassOverBlack() >= MIN_LABEL_CONTRAST) return "css";
  return "solid";
}
