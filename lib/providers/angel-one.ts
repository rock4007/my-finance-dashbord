import type { ProviderHealth } from "@/lib/types";

export async function checkAngelOneConnection(): Promise<ProviderHealth> {
  return {
    key: "angel",
    label: "Angel One SmartAPI",
    status: "AUTH_REQUIRED",
    message: "AUTH_REQUIRED - configure server-side credentials before syncing.",
    manualFallback: true
  };
}
