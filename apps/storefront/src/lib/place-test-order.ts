type Address = {
  email: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pin: string;
  name: string;
};

async function medusa(path: string, init?: RequestInit) {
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
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text.slice(0, 300));
  }
  return response.json();
}

/** Completes one cart with pp_system_default. Amounts are major-unit rupees. */
export async function placeTestOrder(input: Address) {
  const regions = await medusa("/store/regions?fields=*payment_providers");
  if (!regions) {
    return { ok: false as const, notice: "The test shop backend is not running. Run npm run dev." };
  }
  const region = regions.regions?.[0];
  const provider = region?.payment_providers?.find(
    (item: { id: string }) => item.id === "pp_system_default"
  );
  if (!provider) {
    return { ok: false as const, notice: "Error: the manual payment provider is not on the India region." };
  }
  const products = await medusa(
    `/store/products?region_id=${region.id}&limit=1&fields=*variants.calculated_price`
  );
  const variant = products.products?.[0]?.variants?.[0];
  if (!variant) {
    return { ok: false as const, notice: "Error: no placeholder product is published." };
  }
  const created = await medusa("/store/carts", {
    method: "POST",
    body: JSON.stringify({ region_id: region.id }),
  });
  const cartId = created.cart.id as string;
  await medusa(`/store/carts/${cartId}/line-items`, {
    method: "POST",
    body: JSON.stringify({ variant_id: variant.id, quantity: 1 }),
  });
  const [first, ...rest] = input.name.trim().split(" ");
  await medusa(`/store/carts/${cartId}`, {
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
  const options = await medusa(`/store/shipping-options?cart_id=${cartId}`);
  const optionId = options.shipping_options?.[0]?.id;
  if (!optionId) {
    return { ok: false as const, notice: "Error: no placeholder delivery option." };
  }
  await medusa(`/store/carts/${cartId}/shipping-methods`, {
    method: "POST",
    body: JSON.stringify({ option_id: optionId }),
  });
  const collection = await medusa("/store/payment-collections", {
    method: "POST",
    body: JSON.stringify({ cart_id: cartId }),
  });
  await medusa(`/store/payment-collections/${collection.payment_collection.id}/payment-sessions`, {
    method: "POST",
    body: JSON.stringify({ provider_id: "pp_system_default" }),
  });
  const done = await medusa(`/store/carts/${cartId}/complete`, { method: "POST", body: "{}" });
  const order = done.order;
  return {
    ok: true as const,
    id: order.id as string,
    displayId: order.display_id as number,
    total: order.total as number,
    currency: order.currency_code as string,
  };
}
