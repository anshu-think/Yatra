import { DEMO_BANNER } from "@/lib/medusa-store";

/** Demo mode is decided before the empty-cart check. */
export function checkoutRefusal(mode: "demo" | "live", cartId: string | undefined) {
  if (mode === "demo") {
    return { status: 503, body: { error: DEMO_BANNER, demo: true as const } };
  }
  if (!cartId) {
    return { status: 400, body: { error: "Error: your cart is empty.", demo: false as const } };
  }
  return null;
}
