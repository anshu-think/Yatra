/**
 * Concentric radius. Spec choice for the ease: hold the floor from distance
 * R/2 to R, then ease linearly to the element's own radius between R and 2R.
 */
export function innerRadius(
  outer: number,
  border: number,
  padding: number,
  own: number
): number {
  const distance = border + padding;
  const floor = outer / 2;
  if (distance <= outer) {
    return Math.max(outer - distance, floor);
  }
  if (distance >= outer * 2) {
    return own;
  }
  const t = (distance - outer) / outer;
  return floor + (own - floor) * t;
}
