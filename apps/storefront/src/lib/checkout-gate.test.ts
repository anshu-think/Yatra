import { describe, expect, it } from "vitest";
import { DEMO_BANNER } from "./medusa-store";
import { checkoutRefusal } from "./checkout-gate";

describe("checkout demo gate", () => {
  it("returns the demo notice before an empty-cart error", () => {
    const refusal = checkoutRefusal("demo", undefined);
    expect(refusal?.status).toBe(503);
    expect(refusal?.body.error).toBe(DEMO_BANNER);
    expect(refusal?.body.error).not.toContain("cart is empty");
  });

  it("still reports an empty cart when the shop is live", () => {
    expect(checkoutRefusal("live", undefined)?.status).toBe(400);
    expect(checkoutRefusal("live", "cart_1")).toBeNull();
  });
});
