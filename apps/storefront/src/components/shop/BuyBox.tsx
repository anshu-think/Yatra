"use client";

import { useState } from "react";
import type { Variant } from "@/content/catalogue";
import { MagnetButton } from "@/components/motion/MagnetButton";
import { Price } from "@/components/ui/Price";

export function BuyBox({
  handle,
  variants,
}: {
  handle: string;
  variants: Variant[];
}) {
  const [sku, setSku] = useState(variants[0]?.sku ?? "");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const selected = variants.find((item) => item.sku === sku) ?? variants[0];

  async function add() {
    setMessage("");
    const response = await fetch("/api/cart", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ handle, sku, quantity }),
    });
    const body = (await response.json()) as { error?: string; count?: number };
    if (!response.ok) {
      setMessage(body.error || "Error: the test shop could not add this item.");
      return;
    }
    setMessage("Added to cart");
    window.dispatchEvent(new Event("yatra-cart"));
  }

  if (!selected) return null;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void add();
      }}
    >
      <fieldset>
        <legend>Pack size</legend>
        {variants.map((variant) => (
          <label key={variant.sku}>
            <input
              type="radio"
              name="sku"
              value={variant.sku}
              checked={sku === variant.sku}
              onChange={() => setSku(variant.sku)}
            />
            {variant.title} <Price amount={variant.priceInr} />
          </label>
        ))}
      </fieldset>
      <label>
        Quantity
        <input
          type="number"
          min={1}
          max={10}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
        />
      </label>
      <MagnetButton className="btn btn-primary">Add to cart</MagnetButton>
      <p aria-live="polite">{message}</p>
    </form>
  );
}
