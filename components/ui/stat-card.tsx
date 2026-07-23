import { SectionCard } from "@/components/ui/section-card";

export function StatCard({ title, value, detail }: { title: string; value: string; detail: string }) {
  return (
    <SectionCard title={title} className="h-full">
      <div className="space-y-2">
        <div className="text-3xl font-semibold text-accent">{value}</div>
        <p className="text-sm leading-6 text-ink/70">{detail}</p>
      </div>
    </SectionCard>
  );
}