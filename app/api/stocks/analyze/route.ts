import { NextResponse } from "next/server";

import { buildUnavailableStockReport } from "@/lib/provider-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol")?.trim();
  const horizon = searchParams.get("horizon")?.trim();

  if (!symbol || !horizon) {
    return NextResponse.json({ error: "Both stock and horizon are required before analysis." }, { status: 400 });
  }

  return NextResponse.json(buildUnavailableStockReport(symbol, horizon));
}