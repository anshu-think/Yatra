import { describe, expect, it } from "vitest";
import { confirmationHeading, receiptFromOrder } from "./order-receipt";

describe("order receipt", () => {
  it("reads lines, delivery, tax and the total from a Medusa order", () => {
    const receipt = receiptFromOrder({
      display_id: 12,
      item_subtotal: 100,
      tax_total: 0,
      total: 150,
      items: [
        {
          product_title: "PLACEHOLDER Ram Niwas",
          variant_title: "Pack of 20 (placeholder)",
          quantity: 1,
          unit_price: 100,
        },
      ],
      shipping_methods: [
        { name: "Standard delivery (placeholder, to confirm)", amount: 50 },
      ],
    });
    expect(receipt).toEqual({
      displayId: 12,
      lines: [
        {
          title: "PLACEHOLDER Ram Niwas",
          variant: "Pack of 20 (placeholder)",
          quantity: 1,
          amount: 100,
        },
      ],
      subtotal: 100,
      shipping: [{ name: "Standard delivery (placeholder, to confirm)", amount: 50 }],
      tax: 0,
      total: 150,
    });
  });

  it("treats a missing order as not found", () => {
    expect(receiptFromOrder(null)).toBeNull();
    expect(receiptFromOrder({})).toBeNull();
  });

  it("uses a heading that matches whether the order loaded", () => {
    expect(confirmationHeading("ok")).toBe("Test order placed");
    expect(confirmationHeading("missing")).toBe("Order not found");
    expect(confirmationHeading("unavailable")).toBe("We can't load this order right now");
  });
});
