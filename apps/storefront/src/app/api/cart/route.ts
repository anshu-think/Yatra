import { NextResponse } from "next/server";
import { productBySlug } from "@/content/catalogue";
import { DEMO_BANNER } from "@/lib/medusa-store";
import { addMedusaLine, readMedusaCart, shopMode } from "@/lib/medusa-cart";

export async function GET() {
  if ((await shopMode()) === "demo") {
    return NextResponse.json({
      lines: [],
      count: 0,
      demo: true,
      source: "demo",
      notice: DEMO_BANNER,
    });
  }
  const medusa = await readMedusaCart();
  if (medusa) {
    return NextResponse.json(medusa);
  }
  return NextResponse.json({
    lines: [],
    count: 0,
    source: "medusa",
    notice: "",
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as { handle?: string; sku?: string; quantity?: number };
  const handle = body.handle ?? "";
  const sku = body.sku ?? "";
  const quantity = Math.min(10, Math.max(1, Number(body.quantity) || 1));
  const found = productBySlug(handle);
  const variant = found?.product.variants.find((item) => item.sku === sku);
  if (!found || !variant) {
    return NextResponse.json({ error: "Error: unknown placeholder product." }, { status: 400 });
  }

  const medusa = await addMedusaLine({
    handle,
    sku,
    quantity,
    title: found.product.title,
    variantTitle: variant.title,
  });
  if (medusa.ok) {
    return NextResponse.json(medusa.cart);
  }
  if (medusa.demo) {
    return NextResponse.json({ error: DEMO_BANNER, demo: true }, { status: 503 });
  }
  return NextResponse.json({ error: medusa.notice }, { status: 400 });
}
