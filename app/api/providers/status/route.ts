import { NextResponse } from "next/server";

import { getProviderStatuses } from "@/lib/provider-data";

export async function GET() {
  return NextResponse.json(getProviderStatuses());
}