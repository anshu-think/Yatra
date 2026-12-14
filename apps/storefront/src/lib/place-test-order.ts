type Address = {
  email: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pin: string;
  name: string;
};

type CartItem = { quantity?: number };
type Cart = {
  id: string;
  items?: CartItem[];
  shipping_methods?: { id?: string }[];
};

import { DEMO_BANNER, medusaFetch } from "@/lib/medusa-store";

async function medusa(path: string, init?: RequestInit) {
  const result = await medusaFetch(path, init);
  if (!result.ok) {
    if (result.demo) return { demo: true as const };
    throw new Error(`Medusa ${result.status}`);
  }
  return result.body as Record<string, any>;
}

/**
 * Completes the shopper's cart with pp_system_default.
 * Does not add a product. Amounts are major-unit rupees.
 */
export async function placeTestOrder(input: Address & { cartId: string }) {
  const current = await medusa(`/store/carts/${input.cartId}`);
  if ("demo" in current) {
    return { ok: false as const, notice: DEMO_BANNER };
  }
  const cart = current.cart as Cart | undefined;
  const units = (cart?.items ?? []).reduce((sum, item) => sum + Number(item.quantity ?? 0), 0);
  if (!cart || units < 1) {
    return { ok: false as const, notice: "Error: your cart is empty." };
  }
  const regions = await medusa("/store/regions?fields=*payment_providers");
  if ("demo" in regions) {
    return { ok: false as const, notice: DEMO_BANNER };
  }
  const region = regions.regions?.[0];
  const provider = region?.payment_providers?.find(
    (item: { id: string }) => item.id === "pp_system_default"
  );
  if (!provider) {
    return { ok: false as const, notice: "Error: the manual payment provider is not on the India region." };
  }
  const [first, ...rest] = input.name.trim().split(" ");
  await medusa(`/store/carts/${input.cartId}`, {
    method: "POST",
    body: JSON.stringify({
      email: input.email,
      shipping_address: {
        first_name: first || "PLACEHOLDER",
        last_name: rest.join(" ") || "Buyer",
        address_1: input.line1,
        city: input.city,
        province: input.state,
        postal_code: input.pin,
        country_code: "in",
        phone: input.phone,
      },
    }),
  });
  if (!cart.shipping_methods?.length) {
    const options = await medusa(`/store/shipping-options?cart_id=${input.cartId}`);
    if ("demo" in options) {
      return { ok: false as const, notice: DEMO_BANNER };
    }
    const optionId = options.shipping_options?.[0]?.id;
    if (!optionId) {
      return { ok: false as const, notice: "Error: no placeholder delivery option." };
    }
    await medusa(`/store/carts/${input.cartId}/shipping-methods`, {
      method: "POST",
      body: JSON.stringify({ option_id: optionId }),
    });
  }
  const collection = await medusa("/store/payment-collections", {
    method: "POST",
    body: JSON.stringify({ cart_id: input.cartId }),
  });
  if ("demo" in collection) {
    return { ok: false as const, notice: DEMO_BANNER };
  }
  await medusa(`/store/payment-collections/${collection.payment_collection.id}/payment-sessions`, {
    method: "POST",
    body: JSON.stringify({ provider_id: "pp_system_default" }),
  });
  const done = await medusa(`/store/carts/${input.cartId}/complete`, { method: "POST", body: "{}" });
  if ("demo" in done) {
    return { ok: false as const, notice: DEMO_BANNER };
  }
  const order = done.order;
  return {
    ok: true as const,
    id: order.id as string,
    displayId: order.display_id as number,
    total: order.total as number,
    currency: order.currency_code as string,
  };
}
