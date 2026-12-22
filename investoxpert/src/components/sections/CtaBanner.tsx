import { ArrowRight, PhoneCall } from "lucide-react";

interface CtaBannerProps {
  onOpenConsultation: () => void;
}

export function CtaBanner({ onOpenConsultation }: CtaBannerProps) {
  return (
    <section className="bg-surface-muted py-16 sm:py-20">
      <div className="container-ix">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-brand-700 px-6 py-12 text-white shadow-2xl sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                Personalized Real Estate Strategy
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Ready to Shortlist Your Next Home or High-Yield Investment?
              </h2>
              <p className="mt-3 text-base text-slate-200">
                Speak with a senior InvestoXpert advisor for a zero-obligation micro-market
                comparison and private site-visit schedule.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy-900 shadow-lg transition hover:bg-gold-100"
              >
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="tel:+919880083870"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4 text-gold-400" />
                Call Advisory Desk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
