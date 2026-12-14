import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isEmail, isIndiaPhone, isPinCode } from "@/lib/validators";
import { isIndiaSubdivision } from "@/lib/india";
import { MEDUSA_CART_COOKIE, shopMode } from "@/lib/medusa-cart";
import { checkoutRefusal } from "@/lib/checkout-gate";
import { placeTestOrder } from "@/lib/place-test-order";

export async function POST(request: Request) {
  const refusal = checkoutRefusal(await shopMode(), (await cookies()).get(MEDUSA_CART_COOKIE)?.value);
  if (refusal) {
    return NextResponse.json(refusal.body, { status: refusal.status });
  }
  const body = (await request.json()) as Record<string, string>;
  if (!isEmail(body.email ?? "")) {
    return NextResponse.json({ error: "Error: enter an email address." }, { status: 400 });
  }
  if (!isIndiaPhone(body.phone ?? "")) {
    return NextResponse.json({ error: "Error: enter a 10-digit phone number." }, { status: 400 });
  }
  if (!isPinCode(body.pin ?? "")) {
    return NextResponse.json({ error: "Error: enter a 6-digit PIN code." }, { status: 400 });
  }
  if (!isIndiaSubdivision(body.state ?? "")) {
    return NextResponse.json({ error: "Error: choose a state or union territory." }, { status: 400 });
  }
  if (!(body.line1 && body.city && body.name)) {
    return NextResponse.json({ error: "Error: name, address and city are required." }, { status: 400 });
  }
  const cartId = (await cookies()).get(MEDUSA_CART_COOKIE)?.value ?? "";
  try {
    const result = await placeTestOrder({
      cartId,
      email: body.email,
      phone: body.phone,
      line1: body.line1,
      city: body.city,
      state: body.state,
      pin: body.pin,
      name: body.name,
    });
    if (!result.ok) return NextResponse.json({ error: result.notice }, { status: 503 });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Error: the test order was not placed. No payment was taken." },
      { status: 502 }
    );
  }
}
