import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { verifyToken } from "@/lib/auth";

export async function middleware(
  req: NextRequest
) {
  const token =
    req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(
      new URL("/", req.url)
    );
  }

  const verified = await verifyToken(token);

  if (!verified) {
    return NextResponse.redirect(
      new URL("/", req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};