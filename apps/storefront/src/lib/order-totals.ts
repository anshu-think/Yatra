import { catalogue } from "@/content/catalogue";

/** [to confirm] Placeholder delivery. The amount is the catalogue figure, not a new rate. */
export const PLACEHOLDER_DELIVERY_LABEL = "Standard delivery (placeholder, to confirm)";

export function deliveryAmount() {
  return catalogue.shipping.priceInr;
}

/** Shipping is one flat placeholder charge, not a per-unit fee. */
export function orderTotals(lines: { priceInr: number; quantity: number }[]) {
  const subtotal = lines.reduce((sum, line) => sum + line.priceInr * line.quantity, 0);
  const shipping = lines.length ? deliveryAmount() : 0;
  return { subtotal, shipping, total: subtotal + shipping };
}
