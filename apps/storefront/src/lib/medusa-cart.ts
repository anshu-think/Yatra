import { cookies } from "next/headers";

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
  const base = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000";
  const key = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY;
  if (!key) return null;
  const response = await fetch(`${base}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      "x-publishable-api-key": key,
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!response.ok) return null;
  return response.json();
}

export async function readMedusaCart(): Promise<CartView | null> {
  const jar = await cookies();
  const cartId = jar.get(MEDUSA_CART_COOKIE)?.value;
  if (!cartId) return null;
  const body = await storeFetch(`/store/carts/${cartId}`);
  if (!body?.cart) return null;
  return mapCart(body.cart);
}

export async function addMedusaLine(input: {
  handle: string;
  sku: string;
  quantity: number;
  title: string;
  variantTitle: string;
}): Promise<{ ok: true; cart: CartView } | { ok: false; notice: string }> {
  const key = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY;
  if (!key) {
    return {
      ok: false,
      notice: "PLACEHOLDER: the shop cannot be reached right now.",
    };
  }
  try {
    const jar = await cookies();
    let cartId = jar.get(MEDUSA_CART_COOKIE)?.value;
    if (!cartId) {
      const region = await storeFetch("/store/regions");
      const regionId = region?.regions?.[0]?.id;
      if (!regionId) {
        return { ok: false, notice: "PLACEHOLDER: the shop cannot be reached right now." };
      }
      const created = await storeFetch("/store/carts", {
        method: "POST",
        body: JSON.stringify({ region_id: regionId }),
      });
      cartId = created?.cart?.id;
      if (!cartId) {
        return { ok: false, notice: "PLACEHOLDER: the shop cannot be reached right now." };
      }
      jar.set(MEDUSA_CART_COOKIE, cartId, cartCookieOptions());
    }
    const products = await storeFetch(`/store/products?handle=${input.handle}`);
    const variant = products?.products?.[0]?.variants?.find(
      (item: { sku?: string; id: string }) => item.sku === input.sku
    );
    if (!variant) {
      return { ok: false, notice: "PLACEHOLDER product is not in the Medusa catalogue yet." };
    }
    const updated = await storeFetch(`/store/carts/${cartId}/line-items`, {
      method: "POST",
      body: JSON.stringify({ variant_id: variant.id, quantity: input.quantity }),
    });
    if (!updated?.cart) {
      return { ok: false, notice: "Error: the test cart did not accept the line." };
    }
    return { ok: true, cart: mapCart(updated.cart) };
  } catch {
    return { ok: false, notice: "PLACEHOLDER: the shop cannot be reached right now." };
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
