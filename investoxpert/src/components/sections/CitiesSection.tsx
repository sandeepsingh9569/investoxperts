import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CityInfo } from "@/types/property";

interface CitiesSectionProps {
  cities: CityInfo[];
  onSelectCity: (city: string) => void;
}

export function CitiesSection({ cities, onSelectCity }: CitiesSectionProps) {
  return (
    <section id="cities" className="section-pad bg-white scroll-mt-20">
      <div className="container-ix">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Pan-India Presence</span>
            <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
              Explore High-Growth Micro-Markets
            </h2>
            <p className="mt-3 text-base text-slate-600">
              10+ strategic offices connecting homebuyers, investors, and NRIs with India’s top
              tier-1 and tier-2 real estate corridors.
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Click a city to filter listings
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((city) => (
            <button
              key={city.name}
              type="button"
              onClick={() => onSelectCity(city.name)}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-surface-border bg-navy-900 text-left shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-cardHover"
            >
              <Image
                src={city.image}
                alt={`Real estate projects in ${city.name}`}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-400">
                  {city.region}
                </p>
                <h3 className="mt-1 text-2xl font-bold">{city.name}</h3>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-200">
                  <span>{city.projectsCount} Verified Projects</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition group-hover:bg-brand-500">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="mt-2 border-t border-white/15 pt-2 text-[11px] text-slate-300">
                  Avg. ticket: {city.avgPriceRange}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
