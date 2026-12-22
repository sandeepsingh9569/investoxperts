import { Compass, Globe, KeyRound, Landmark, ShieldCheck, TrendingUp } from "lucide-react";
import type { ServiceItem } from "@/types/property";

interface ServicesSectionProps {
  services: ServiceItem[];
}

const ICON_MAP = {
  compass: Compass,
  trendingUp: TrendingUp,
  globe: Globe,
  shieldCheck: ShieldCheck,
  landmark: Landmark,
  key: KeyRound,
};

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="section-pad bg-surface-muted scroll-mt-20">
      <div className="container-ix">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Full-Stack Advisory</span>
          <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
            Services Built Around Your Long-Term Wealth
          </h2>
          <p className="mt-3 text-base text-slate-600">
            From your very first shortlist to possession keys and leasing support, one dedicated
            advisory desk manages every milestone transparently.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <div
                key={service.id}
                className="group rounded-2xl border border-surface-border bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-cardHover"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-surface-muted px-3 py-1 text-[11px] font-semibold text-slate-600">
                    {service.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
