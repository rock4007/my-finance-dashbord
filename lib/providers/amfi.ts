import type { ProviderHealth } from "@/lib/types";
import { DATA_UNAVAILABLE_MESSAGE } from "@/lib/constants";

export async function checkAmfiFeed(): Promise<ProviderHealth> {
  return {
    key: "amfi",
    label: "AMFI NAV Feed",
    status: "DATA_UNAVAILABLE",
    message: DATA_UNAVAILABLE_MESSAGE,
    manualFallback: true
  };
}
