import { medusaFetch } from "@/lib/medusa-store";

export type OrderLine = {
  title: string;
  variant: string;
  quantity: number;
  amount: number;
};

export type OrderReceipt = {
  displayId: number;
  lines: OrderLine[];
  subtotal: number;
  shipping: { name: string; amount: number }[];
  tax: number;
  total: number;
};

type RawItem = {
  title?: string;
  product_title?: string;
  variant_title?: string;
  quantity?: number | string;
  unit_price?: number | string;
};

type RawMethod = {
  name?: string;
  amount?: number | string;
};

type RawOrder = {
  display_id?: number | string;
  item_subtotal?: number | string;
  tax_total?: number | string;
  total?: number | string;
  items?: RawItem[];
  shipping_methods?: RawMethod[];
};

function num(value: unknown) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function receiptFromOrder(order: RawOrder | null | undefined): OrderReceipt | null {
  if (!order || order.display_id == null || order.total == null) return null;
  const lines = (order.items ?? []).map((item) => {
    const quantity = num(item.quantity);
    const unit = num(item.unit_price);
    return {
      title: item.product_title || item.title || "Item",
      variant: item.variant_title || "",
      quantity,
      amount: unit * quantity,
    };
  });
  const shipping = (order.shipping_methods ?? []).map((method) => ({
    name: method.name || "Delivery",
    amount: num(method.amount),
  }));
  return {
    displayId: num(order.display_id),
    lines,
    subtotal: num(order.item_subtotal),
    shipping,
    tax: num(order.tax_total),
    total: num(order.total),
  };
}

export function confirmationHeading(status: "ok" | "missing" | "unavailable") {
  if (status === "ok") return "Test order placed";
  if (status === "missing") return "Order not found";
  return "We can't load this order right now";
}

export async function readOrder(id: string): Promise<
  | { status: "ok"; receipt: OrderReceipt }
  | { status: "missing" }
  | { status: "unavailable" }
> {
  if (!id) return { status: "missing" };
  const result = await medusaFetch(
    `/store/orders/${encodeURIComponent(id)}?fields=*items,*shipping_methods`
  );
  if (!result.ok) {
    if (!result.demo && result.status === 404) return { status: "missing" };
    return { status: "unavailable" };
  }
  const order = (result.body as { order?: RawOrder } | null)?.order;
  const receipt = receiptFromOrder(order);
  if (!receipt) return { status: "missing" };
  return { status: "ok", receipt };
}
