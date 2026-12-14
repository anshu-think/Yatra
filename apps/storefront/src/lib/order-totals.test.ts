import { describe, expect, it } from "vitest";
import { orderTotals } from "./order-totals";

const pack = { priceInr: 100, quantity: 1 };

describe("order totals", () => {
  it("charges one ₹100 pack plus the flat placeholder delivery", () => {
    expect(orderTotals([pack])).toEqual({ subtotal: 100, shipping: 50, total: 150 });
  });

  it("keeps delivery flat when the quantity is 2", () => {
    expect(orderTotals([{ priceInr: 100, quantity: 2 }])).toEqual({
      subtotal: 200,
      shipping: 50,
      total: 250,
    });
  });
});
