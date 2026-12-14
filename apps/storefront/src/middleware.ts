import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { robotsTagValue } from "@/lib/site";

export function middleware(_request: NextRequest) {
  const response = NextResponse.next();
  const tag = robotsTagValue();
  if (tag) response.headers.set("X-Robots-Tag", tag);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
