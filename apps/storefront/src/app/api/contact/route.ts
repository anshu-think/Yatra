import { NextResponse } from "next/server";
import { isEmail } from "@/lib/validators";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    message?: string;
    company?: string;
  };
  if (body.company) return NextResponse.json({ ok: true });
  const name = (body.name ?? "").slice(0, 100);
  const email = (body.email ?? "").slice(0, 254);
  const message = (body.message ?? "").slice(0, 2000);
  if (!name || !isEmail(email) || !message) {
    return NextResponse.json({ error: "Error: check the form." }, { status: 400 });
  }
  console.log("contact form submitted (not sent)");
  return NextResponse.json({ ok: true });
}
