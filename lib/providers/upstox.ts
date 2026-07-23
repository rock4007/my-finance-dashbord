import type { ProviderHealth } from "@/lib/types";

export async function checkUpstoxConnection(): Promise<ProviderHealth> {
  return {
    key: "upstox",
    label: "Upstox",
    status: "AUTH_REQUIRED",
    message: "AUTH_REQUIRED - configure server-side credentials before syncing.",
    manualFallback: true
  };
}
