import type { StatItem } from "@/types/property";

interface StatsStripProps {
  stats: StatItem[];
}

export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <section
      aria-label="InvestoXpert track record"
      className="border-b border-surface-border bg-white"
    >
      <div className="container-ix py-10 sm:py-12">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-surface-border bg-surface-muted/60 px-5 py-5 transition hover:border-brand-200 hover:bg-white"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-brand-600">{stat.label}</p>
              <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
