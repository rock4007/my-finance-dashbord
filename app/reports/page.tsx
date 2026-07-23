import Link from "next/link";

import { SectionCard } from "@/components/ui/section-card";

export default function ReportsPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <SectionCard title="Monthly portfolio report">
        <Link href="/api/reports/export/csv" className="text-sm text-accent">Export CSV</Link>
        <div className="mt-2 text-sm text-ink/65">Excel-friendly CSV export available.</div>
        <Link href="/api/reports/export/excel-csv" className="mt-2 block text-sm text-accent">Export Excel-friendly CSV</Link>
      </SectionCard>
      <SectionCard title="Yearly tax summary">
        <Link href="/api/reports/export/pdf" className="text-sm text-accent">Export PDF</Link>
        <div className="mt-2 text-sm text-ink/65">Includes compliance disclaimer on every export.</div>
      </SectionCard>
      <SectionCard title="Goal progress report">
        <div className="text-sm text-ink/65">Supports goal funding review without buy/sell calls.</div>
      </SectionCard>
      <SectionCard title="Asset allocation report">
        <div className="text-sm text-ink/65">Use together with rule engine signals and audit logs.</div>
      </SectionCard>
    </div>
  );
}