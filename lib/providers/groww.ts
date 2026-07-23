import type { ProviderHealth } from "@/lib/types";

export async function checkGrowwConnection(): Promise<ProviderHealth> {
  return {
    key: "groww",
    label: "Groww",
    status: "AUTH_REQUIRED",
    message: "AUTH_REQUIRED - configure server-side credentials before syncing.",
    manualFallback: true
  };
}
