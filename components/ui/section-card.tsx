import { cn } from "@/lib/utils";

export function SectionCard({
  title,
  children,
  className,
  eyebrow
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  eyebrow?: string;
}) {
  return (
    <section className={cn("rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-panel", className)}>
      <div className="mb-4 flex flex-col gap-1">
        {eyebrow ? <span className="text-xs uppercase tracking-[0.24em] text-ink/45">{eyebrow}</span> : null}
        <h2 className="text-xl font-semibold text-ink">{title}</h2>
      </div>
      {children}
    </section>
  );
}