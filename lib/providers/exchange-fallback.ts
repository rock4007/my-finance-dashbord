import type { ProviderHealth } from "@/lib/types";

export async function checkExchangeFallback(): Promise<ProviderHealth> {
  return {
    key: "nse-bse",
    label: "NSE/BSE fallback",
    status: "DATA_UNAVAILABLE",
    message: "Only use exchange fallback where legally allowed. Verify entitlements manually.",
    manualFallback: true
  };
}
