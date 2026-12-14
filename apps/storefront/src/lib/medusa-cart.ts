import { cookies } from "next/headers";
import { DEMO_BANNER, medusaConfig, medusaFetch } from "@/lib/medusa-store";

export const MEDUSA_CART_COOKIE = "yatra_medusa_cart";

export function cartCookieOptions() {
  return {
    httpOnly: true as const,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
  };
}

type CartView = {
  lines: {
    id?: string;
    sku: string;
    handle: string;
    title: string;
    variant: string;
    priceInr: number;
    quantity: number;
  }[];
  count: number;
  source: "medusa";
  cartId: string;
};

/**
 * Talks to the local Medusa store API when a publishable key is configured.
 * Amounts are major units (rupees). The manual provider id is pp_system_default.
 * Stripe is not called. See docs/PAYMENTS.md.
 */
async function storeFetch(path: string, init?: RequestInit) {
  const result = await medusaFetch(path, init);
  if (!result.ok) return result;
  return { ok: true as const, body: result.body as Record<string, any> };
}

export async function shopMode(): Promise<"demo" | "live"> {
  const config = medusaConfig();
  if (!config) return "demo";
  try {
    const response = await fetch(`${config.url}/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok ? "live" : "demo";
  } catch {
    return "demo";
  }
}

export async function readMedusaCart(): Promise<CartView | null> {
  const jar = await cookies();
  const cartId = jar.get(MEDUSA_CART_COOKIE)?.value;
  if (!cartId) return null;
  const result = await storeFetch(`/store/carts/${cartId}`);
  if (!result.ok || !result.body.cart) return null;
  return mapCart(result.body.cart);
}

export async function addMedusaLine(input: {
  handle: string;
  sku: string;
  quantity: number;
  title: string;
  variantTitle: string;
}): Promise<{ ok: true; cart: CartView } | { ok: false; demo?: boolean; notice: string }> {
  if (!medusaConfig()) {
    return { ok: false, demo: true, notice: DEMO_BANNER };
  }
  try {
    const jar = await cookies();
    let cartId = jar.get(MEDUSA_CART_COOKIE)?.value;
    if (!cartId) {
      const region = await storeFetch("/store/regions");
      if (!region.ok) {
        return { ok: false, demo: region.demo, notice: DEMO_BANNER };
      }
      const regionId = region.body.regions?.[0]?.id;
      if (!regionId) {
        return { ok: false, notice: "PLACEHOLDER: the shop cannot be reached right now." };
      }
      const created = await storeFetch("/store/carts", {
        method: "POST",
        body: JSON.stringify({ region_id: regionId }),
      });
      if (!created.ok) {
        return { ok: false, demo: created.demo, notice: DEMO_BANNER };
      }
      cartId = created.body.cart?.id;
      if (!cartId) {
        return { ok: false, notice: "PLACEHOLDER: the shop cannot be reached right now." };
      }
      jar.set(MEDUSA_CART_COOKIE, cartId, cartCookieOptions());
    }
    const products = await storeFetch(`/store/products?handle=${encodeURIComponent(input.handle)}`);
    if (!products.ok) {
      return { ok: false, demo: products.demo, notice: DEMO_BANNER };
    }
    const variant = products.body.products?.[0]?.variants?.find(
      (item: { sku?: string; id: string }) => item.sku === input.sku
    );
    if (!variant) {
      return { ok: false, notice: "PLACEHOLDER product is not in the Medusa catalogue yet." };
    }
    const updated = await storeFetch(`/store/carts/${cartId}/line-items`, {
      method: "POST",
      body: JSON.stringify({ variant_id: variant.id, quantity: input.quantity }),
    });
    if (!updated.ok || !updated.body.cart) {
      return {
        ok: false,
        demo: updated.ok ? false : updated.demo,
        notice: updated.ok ? "Error: the test cart did not accept the line." : DEMO_BANNER,
      };
    }
    return { ok: true, cart: mapCart(updated.body.cart) };
  } catch {
    return { ok: false, demo: true, notice: DEMO_BANNER };
  }
}

function mapCart(cart: {
  id: string;
  items?: {
    id: string;
    quantity: number;
    title?: string;
    variant_title?: string;
    variant_sku?: string;
    unit_price?: number;
    product_handle?: string;
  }[];
}): CartView {
  const lines = (cart.items ?? []).map((item) => ({
    id: item.id,
    sku: item.variant_sku ?? "",
    handle: item.product_handle ?? "",
    title: item.title ?? "PLACEHOLDER",
    variant: item.variant_title ?? "",
    priceInr: Number(item.unit_price ?? 0),
    quantity: item.quantity,
  }));
  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    source: "medusa",
    cartId: cart.id,
  };
}
