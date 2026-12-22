import Image from "next/image";
import { Award, CheckCircle2, FileSearch, Handshake } from "lucide-react";

const PILLARS = [
  {
    icon: Handshake,
    title: "Zero-Pressure Consulting",
    description:
      "We compare pros and cons objectively across developers—never pushing locked inventory.",
  },
  {
    icon: FileSearch,
    title: "Independent Legal & RERA Checks",
    description:
      "Every recommended project is audited for land titles, approvals, and construction velocity.",
  },
  {
    icon: Award,
    title: "Award-Winning Track Record",
    description:
      "Recipient of the Big Impact Creator Award & Delhi Icon Award in real estate consultancy.",
  },
];

export function WhyInvestoXpert() {
  return (
    <section className="section-pad bg-white">
      <div className="container-ix grid items-center gap-12 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-surface-border shadow-cardHover">
            <Image
              src="/images/advisory-office.jpg"
              alt="InvestoXpert real estate advisory consultation lounge"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-surface-border bg-navy-950 p-5 text-white shadow-xl sm:absolute sm:-bottom-6 sm:-right-4 sm:mt-0 sm:max-w-xs sm:flex-col sm:items-start">
            <div className="flex items-center gap-2 text-gold-400">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Trusted Since 2016</span>
            </div>
            <p className="mt-0 text-sm font-semibold leading-snug text-slate-100 sm:mt-2">
              Headquartered at Sector 136, Noida with regional hubs in Gurugram, Mumbai &amp; Bengaluru.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <span className="eyebrow">Why InvestoXpert</span>
          <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
            Research-First Real Estate Advisory You Can Trust
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Founded in 2016 by Vishal Raheja, InvestoXpert bridges discerning property buyers and
            India’s most credible developers with transparent data, disciplined negotiation, and
            end-to-end execution.
          </p>

          <div className="mt-8 space-y-5">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-surface-border bg-surface-muted/60 p-4 transition hover:bg-white hover:shadow-card"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy-900">{title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
