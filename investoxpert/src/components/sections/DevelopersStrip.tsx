import type { DeveloperPartner } from "@/types/property";

interface DevelopersStripProps {
  developers: DeveloperPartner[];
}

export function DevelopersStrip({ developers }: DevelopersStripProps) {
  return (
    <section className="border-y border-surface-border bg-white py-12">
      <div className="container-ix">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Authorized Channel Partners With India’s Leading Developers
        </p>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {developers.map((dev) => (
            <div
              key={dev.name}
              className="flex flex-col items-center justify-center rounded-xl border border-surface-border bg-surface-muted/60 px-3 py-4 text-center transition hover:border-brand-200 hover:bg-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 font-display text-xs font-bold text-gold-400">
                {dev.initials}
              </span>
              <p className="mt-2.5 text-xs font-bold text-navy-900">{dev.name}</p>
              <p className="mt-0.5 text-[10px] text-slate-500">{dev.cityFocus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
