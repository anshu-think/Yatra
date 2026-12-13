import { formatInr } from "@/lib/format-inr";

export function Price({
  amount,
  placeholder = true,
}: {
  amount: number;
  placeholder?: boolean;
}) {
  return (
    <span className="price" data-placeholder={placeholder ? "true" : undefined}>
      <span className="price-amount">{formatInr(amount)}</span>
      {placeholder ? <span className="placeholder-tag">PLACEHOLDER</span> : null}
    </span>
  );
}
