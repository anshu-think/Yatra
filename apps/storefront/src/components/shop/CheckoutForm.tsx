"use client";

import { useEffect, useState } from "react";
import { Glass } from "@/components/glass/Glass";
import { OrderSummary } from "@/components/shop/OrderSummary";
import { INDIA_SUBDIVISIONS } from "@/lib/india";
import { isEmail, isIndiaPhone, isPinCode } from "@/lib/validators";
import { DEMO_BANNER } from "@/lib/medusa-store";

type Line = { priceInr: number; quantity: number };

export function CheckoutForm() {
  const [error, setError] = useState("");
  const [demo, setDemo] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);

  useEffect(() => {
    fetch("/api/cart")
      .then((response) => response.json())
      .then((body: { lines?: Line[]; demo?: boolean; notice?: string }) => {
        setLines(body.lines ?? []);
        setDemo(Boolean(body.demo));
        if (body.demo && body.notice) setError(body.notice);
      })
      .catch(() => {
        setDemo(true);
        setError(DEMO_BANNER);
      });
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const pin = String(data.get("pin") ?? "");
    const state = String(data.get("state") ?? "");
    if (!isEmail(email)) {
      setError("Error: enter an email address.");
      return;
    }
    if (!isIndiaPhone(phone)) {
      setError("Error: enter a 10-digit phone number.");
      return;
    }
    if (!isPinCode(pin)) {
      setError("Error: enter a 6-digit PIN code.");
      return;
    }
    if (!state) {
      setError("Error: choose a state or union territory.");
      return;
    }
    setError("");
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email,
        phone,
        pin,
        state,
        line1: String(data.get("line1") ?? ""),
        city: String(data.get("city") ?? ""),
        name: String(data.get("name") ?? "PLACEHOLDER Buyer"),
      }),
    });
    const payload = (await response.json()) as { error?: string; id?: string; demo?: boolean };
    if (!response.ok || !payload.id) {
      if (payload.demo || payload.error === DEMO_BANNER) {
        setDemo(true);
        setError(DEMO_BANNER);
        return;
      }
      setError(payload.error || "Error: the test order was not placed.");
      return;
    }
    window.location.assign(`/order/${payload.id}/confirmed`);
  }

  if (demo) {
    return <p role="status">{error || DEMO_BANNER}</p>;
  }

  return (
    <form className="field" onSubmit={onSubmit}>
      <p>Test mode: no payment is taken.</p>
      <p>PLACEHOLDER: tax handling to confirm. No tax is added in this test run.</p>
      {lines.length ? <OrderSummary lines={lines} /> : null}
      <label htmlFor="full-name">Full name</label>
      <input id="full-name" name="name" autoComplete="name" defaultValue="PLACEHOLDER Buyer" required />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" required />
      <label htmlFor="phone">Phone</label>
      <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
      <label htmlFor="line1">Address line 1</label>
      <input id="line1" name="line1" autoComplete="address-line1" required />
      <label htmlFor="city">City</label>
      <input id="city" name="city" autoComplete="address-level2" required />
      <label htmlFor="state">State</label>
      <select id="state" name="state" required defaultValue="">
        <option value="" disabled>
          Choose
        </option>
        {INDIA_SUBDIVISIONS.map((item) => (
          <option key={item.code} value={item.code}>
            {item.name}
          </option>
        ))}
      </select>
      <label htmlFor="pin">PIN code</label>
      <input id="pin" name="pin" inputMode="numeric" autoComplete="postal-code" required />
      <p>Country: India</p>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      <Glass shape="pill">
        <button className="btn btn-primary" type="submit">
          Place test order
        </button>
      </Glass>
    </form>
  );
}
