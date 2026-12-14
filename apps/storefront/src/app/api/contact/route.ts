import { NextResponse } from "next/server";

/** The form uses mailto. This route must not pretend a message was sent. */
export async function POST() {
  return NextResponse.json(
    { error: "Error: this form does not send. Email us instead." },
    { status: 501 }
  );
}
