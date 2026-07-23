import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Keep middleware edge-safe for Vercel deployment.
// Auth checks can be reintroduced with an edge-compatible strategy.
export function middleware(_: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/portfolio/:path*", "/stock-analyser/:path*", "/mutual-funds/:path*", "/gold/:path*", "/goals/:path*", "/tax/:path*", "/expenses/:path*", "/reports/:path*", "/settings/:path*"]
};