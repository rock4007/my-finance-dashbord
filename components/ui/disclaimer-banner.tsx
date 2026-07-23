import { COMPLIANCE_DISCLAIMER } from "@/lib/constants";

export function DisclaimerBanner() {
  return (
    <div className="rounded-2xl border border-warn/30 bg-warn/10 px-4 py-3 text-sm text-warn">
      {COMPLIANCE_DISCLAIMER}
    </div>
  );
}