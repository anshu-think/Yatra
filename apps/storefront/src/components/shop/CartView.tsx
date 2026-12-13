"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    fetch("/api/cart")
      .then((response) => response.json())
      .then((body: { lines?: Line[]; notice?: string }) => {
        setLines(body.lines ?? []);
        setNotice(body.notice ?? "");
      })
      .catch(() => setNotice("The test shop backend is not running. Run npm run dev."));
  }, []);

  const subtotal = lines.reduce((sum, line) => sum + line.priceInr * line.quantity, 0);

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
      <p>
        Subtotal <Price amount={subtotal} />
      </p>
      <p>PLACEHOLDER: tax handling to confirm.</p>
    </div>
  );
}
