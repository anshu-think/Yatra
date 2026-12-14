import { Price } from "@/components/ui/Price";
import { PLACEHOLDER_DELIVERY_LABEL, orderTotals } from "@/lib/order-totals";

export function OrderSummary({
  lines,
}: {
  lines: { priceInr: number; quantity: number }[];
}) {
  const totals = orderTotals(lines);
  return (
    <div>
      <p>
        Subtotal <Price amount={totals.subtotal} />
      </p>
      <p>
        {PLACEHOLDER_DELIVERY_LABEL} <Price amount={totals.shipping} />
      </p>
      <p>
        Total <Price amount={totals.total} />
      </p>
    </div>
  );
}
