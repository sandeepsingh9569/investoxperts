import { Quote, Star } from "lucide-react";
import type { TestimonialItem } from "@/types/property";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="section-pad bg-surface-muted">
      <div className="container-ix">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Client Stories</span>
          <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
            Trusted by Homebuyers, Investors &amp; NRIs
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Real feedback from families and portfolio investors who closed RERA-verified deals
            with InvestoXpert.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-surface-border bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-cardHover"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-gold-500" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-brand-100" />
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                “{item.quote}”
              </p>

              <div className="mt-6 border-t border-surface-border pt-4">
                <p className="font-display text-sm font-bold text-navy-900">{item.name}</p>
                <p className="text-xs text-slate-500">
                  {item.role} • {item.city}
                </p>
                <p className="mt-2 inline-block rounded-md bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-600">
                  {item.propertyBought}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
