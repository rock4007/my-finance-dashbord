import type { ProviderHealth } from "@/lib/types";

export async function checkZerodhaConnection(): Promise<ProviderHealth> {
  return {
    key: "zerodha",
    label: "Zerodha Kite Connect",
    status: "AUTH_REQUIRED",
    message: "AUTH_REQUIRED - configure server-side credentials before syncing.",
    manualFallback: true
  };
}
