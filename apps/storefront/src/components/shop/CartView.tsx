"use client";

import { useEffect, useState } from "react";
import { OrderSummary } from "@/components/shop/OrderSummary";
import { Price } from "@/components/ui/Price";

type Line = {
  sku: string;
  title: string;
  variant: string;
  priceInr: number;
  quantity: number;
};

export function CartView() {
  const [lines, setLines] = useState<Line[]>([]);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/cart")
      .then((response) => response.json())
      .then((body: { lines?: Line[]; notice?: string }) => {
        setLines(body.lines ?? []);
        setNotice(body.notice ?? "");
      })
      .catch(() => setNotice("PLACEHOLDER: the shop cannot be reached right now."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Loading your cart.</p>;
  }

  if (!lines.length) {
    return (
      <p data-placeholder="true">
        PLACEHOLDER: your cart is empty. {notice}
      </p>
    );
  }

  return (
    <div data-placeholder="true">
      {notice ? <p>{notice}</p> : null}
      <ul>
        {lines.map((line) => (
          <li key={line.sku}>
            {line.title} — {line.variant} × {line.quantity}{" "}
            <Price amount={line.priceInr * line.quantity} />
          </li>
        ))}
      </ul>
      <OrderSummary lines={lines} />
      <p>PLACEHOLDER: tax handling to confirm. No tax is added in this test run.</p>
    </div>
  );
}
