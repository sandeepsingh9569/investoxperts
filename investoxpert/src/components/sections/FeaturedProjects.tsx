"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, CalendarDays, MapPin, Maximize2, RotateCcw, TrendingUp } from "lucide-react";
import type { Project, PropertyCategory } from "@/types/property";

interface FeaturedProjectsProps {
  projects: Project[];
  selectedCategory: PropertyCategory | "All";
  selectedCity: string;
  maxBudget: string;
  onCategoryChange: (value: PropertyCategory | "All") => void;
  onResetFilters: () => void;
  onOpenConsultation: (context?: { project?: string; city?: string }) => void;
}

const FILTER_TABS: Array<PropertyCategory | "All"> = [
  "All",
  "Residential",
  "Commercial",
  "Plots",
];

export function FeaturedProjects({
  projects,
  selectedCategory,
  selectedCity,
  maxBudget,
  onCategoryChange,
  onResetFilters,
  onOpenConsultation,
}: FeaturedProjectsProps) {
  const filtered = projects.filter((project) => {
    if (selectedCategory !== "All" && project.category !== selectedCategory) {
      return false;
    }
    if (selectedCity !== "All" && project.city !== selectedCity) {
      return false;
    }
    if (maxBudget !== "any") {
      const cap = Number(maxBudget);
      if (cap === 10) {
        if (project.priceCrore < 5) return false;
      } else if (project.priceCrore > cap) {
        return false;
      }
    }
    return true;
  });

  const hasActiveFilter =
    selectedCategory !== "All" || selectedCity !== "All" || maxBudget !== "any";

  return (
    <section id="projects" className="section-pad bg-surface-muted scroll-mt-20">
      <div className="container-ix">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Curated Inventory</span>
            <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
              Featured RERA-Verified Projects
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Handpicked luxury residences, high-yield commercial assets, and freehold villa
              plots vetted by our research desk for location strength and developer pedigree.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onCategoryChange(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === tab
                    ? "bg-navy-900 text-white shadow-sm"
                    : "border border-surface-border bg-white text-slate-600 hover:border-brand-300 hover:text-brand-600"
                }`}
              >
                {tab === "All" ? "All Projects" : tab}
              </button>
            ))}
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-dashed border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-navy-900 hover:text-navy-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            ) : null}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <h3 className="text-lg font-bold text-navy-900">
              No projects match those exact filters
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Try widening your budget range or talk to our advisory desk for off-market inventory.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="rounded-xl border border-surface-border px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-surface-muted"
              >
                Show All Projects
              </button>
              <button
                type="button"
                onClick={() => onOpenConsultation({ city: selectedCity !== "All" ? selectedCity : "Noida" })}
                className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Ask an Advisor
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-cardHover"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={project.image}
                    alt={`${project.title} in ${project.location}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy-900 shadow-sm">
                      {project.status}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-navy-950/80 px-2.5 py-1 text-[11px] font-semibold text-gold-400 backdrop-blur-sm">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      RERA
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-200">
                        {project.category}
                      </p>
                      <p className="font-display text-xl font-bold">{project.priceLabel}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                      <TrendingUp className="h-3 w-3" />
                      {project.roiEstimate}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                    {project.developer}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-navy-900 group-hover:text-brand-600 transition">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    {project.location}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-surface-muted p-3 text-xs">
                    <div className="flex items-start gap-2">
                      <Maximize2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                      <div>
                        <p className="font-semibold text-navy-900">{project.configuration}</p>
                        <p className="text-slate-500">{project.areaSqFt}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                      <div>
                        <p className="font-semibold text-navy-900">Possession</p>
                        <p className="text-slate-500">{project.possession}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 pt-1">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-surface-border py-2.5 text-xs font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-surface-muted"
                    >
                      View Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenConsultation({ project: project.title, city: project.city })
                      }
                      className="flex-1 rounded-xl bg-brand-500 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-600"
                    >
                      Get Brochure
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
