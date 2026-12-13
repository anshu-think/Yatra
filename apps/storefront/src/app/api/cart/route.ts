import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { productBySlug } from "@/content/catalogue";
import { addMedusaLine, readMedusaCart } from "@/lib/medusa-cart";

type Line = { sku: string; handle: string; title: string; variant: string; priceInr: number; quantity: number };

const COOKIE = "yatra_cart";

async function readLocal(): Promise<Line[]> {
  const jar = await cookies();
  const raw = jar.get(COOKIE)?.value;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Line[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET() {
  const medusa = await readMedusaCart();
  if (medusa) {
    return NextResponse.json(medusa);
  }
  const lines = await readLocal();
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  return NextResponse.json({
    lines,
    count,
    source: "local-placeholder",
    notice: "The test shop backend is not running. Run npm run dev.",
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

  const lines = await readLocal();
  const existing = lines.find((line) => line.sku === sku);
  if (existing) existing.quantity = Math.min(10, existing.quantity + quantity);
  else {
    lines.push({
      sku,
      handle,
      title: found.product.title,
      variant: variant.title,
      priceInr: variant.priceInr,
      quantity,
    });
  }
  const response = NextResponse.json({
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    source: "local-placeholder",
    notice: medusa.notice,
  });
  response.cookies.set(COOKIE, JSON.stringify(lines), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return response;
}
