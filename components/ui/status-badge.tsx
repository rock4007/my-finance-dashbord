import { AlertTriangle, CheckCircle2, Clock3, KeyRound, PencilLine } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ProviderStatus, SignalColor } from "@/lib/types";

const providerStyleMap: Record<ProviderStatus, string> = {
  LIVE: "border-accent/40 bg-accent/10 text-accent",
  DELAYED: "border-warn/40 bg-warn/10 text-warn",
  AUTH_REQUIRED: "border-danger/40 bg-danger/10 text-danger",
  RATE_LIMITED: "border-warn/40 bg-warn/10 text-warn",
  DATA_UNAVAILABLE: "border-danger/40 bg-danger/10 text-danger",
  MANUAL: "border-white/15 bg-white/5 text-ink"
};

const providerIconMap: Record<ProviderStatus, typeof Clock3> = {
  LIVE: CheckCircle2,
  DELAYED: Clock3,
  AUTH_REQUIRED: KeyRound,
  RATE_LIMITED: Clock3,
  DATA_UNAVAILABLE: AlertTriangle,
  MANUAL: PencilLine
};

const signalStyleMap: Record<SignalColor, string> = {
  green: "border-accent/40 bg-accent/10 text-accent",
  amber: "border-warn/40 bg-warn/10 text-warn",
  red: "border-danger/40 bg-danger/10 text-danger"
};

export function ProviderStatusBadge({ status }: { status: ProviderStatus }) {
  const Icon = providerIconMap[status];

  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]", providerStyleMap[status])}>
      <Icon className="h-3.5 w-3.5" />
      {status}
    </span>
  );
}

export function SignalBadge({ signal }: { signal: SignalColor }) {
  return (
    <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]", signalStyleMap[signal])}>
      {signal}
    </span>
  );
}