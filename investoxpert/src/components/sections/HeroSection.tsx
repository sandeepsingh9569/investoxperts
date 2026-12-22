"use client";

import Image from "next/image";
import { ArrowRight, Building2, CheckCircle2, MapPin, Search, ShieldCheck, Trees } from "lucide-react";
import type { PropertyCategory } from "@/types/property";

interface HeroSectionProps {
  selectedCategory: PropertyCategory | "All";
  selectedCity: string;
  maxBudget: string;
  onCategoryChange: (value: PropertyCategory | "All") => void;
  onCityChange: (value: string) => void;
  onBudgetChange: (value: string) => void;
  onSearchSubmit: () => void;
  onOpenConsultation: (context?: { project?: string; city?: string }) => void;
  renderedAtFormatted: string;
  marketSnapshotId: string;
}

const CATEGORIES: Array<{ label: string; value: PropertyCategory; icon: typeof Building2 }> = [
  { label: "Residential", value: "Residential", icon: Building2 },
  { label: "Commercial", value: "Commercial", icon: Search },
  { label: "Plots", value: "Plots", icon: Trees },
];

export function HeroSection({
  selectedCategory,
  selectedCity,
  maxBudget,
  onCategoryChange,
  onCityChange,
  onBudgetChange,
  onSearchSubmit,
  onOpenConsultation,
  renderedAtFormatted,
  marketSnapshotId,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <Image
        src="/images/hero-skyline.jpg"
        alt="Modern luxury residential skyline across India at twilight"
        fill
        priority
        className="object-cover object-center opacity-55"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-900/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40"
        aria-hidden="true"
      />

      <div className="container-ix relative z-10 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>RERA-Verified Advisory</span>
            <span className="text-white/30">•</span>
            <span className="text-gold-400">SSR Snapshot {marketSnapshotId}</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]">
            Invest Smarter in India’s{" "}
            <span className="text-gold-400">Premier Real Estate</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Data-backed research, zero-pressure consulting, and end-to-end transaction support
            across luxury homes, pre-leased commercial spaces, and freehold villa plots.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenConsultation({ city: selectedCity !== "All" ? selectedCity : "Noida" })}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
            >
              Schedule Free Advisory
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Explore Verified Launches
            </a>
          </div>
        </div>

        {/* Interactive Property Search Console */}
        <div className="mt-10 max-w-5xl rounded-2xl border border-white/15 bg-white p-3 text-navy-900 shadow-search sm:mt-12 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-border pb-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Property Category">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "All"}
                onClick={() => onCategoryChange("All")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === "All"
                    ? "bg-navy-900 text-white"
                    : "text-slate-600 hover:bg-surface-muted"
                }`}
              >
                All Assets
              </button>
              {CATEGORIES.map(({ label, value, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === value}
                  onClick={() => onCategoryChange(value)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === value
                      ? "bg-brand-500 text-white"
                      : "text-slate-600 hover:bg-surface-muted"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
            <span className="hidden text-[11px] font-medium text-slate-500 md:inline">
              Server-rendered: {renderedAtFormatted} IST
            </span>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <label className="flex flex-col gap-1 rounded-xl border border-surface-border bg-surface-muted/70 px-3.5 py-2.5 lg:col-span-4">
              <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <MapPin className="h-3 w-3 text-brand-500" />
                Location
              </span>
              <select
                value={selectedCity}
                onChange={(e) => onCityChange(e.target.value)}
                className="bg-transparent text-sm font-semibold text-navy-900 outline-none"
              >
                <option value="All">All Major Cities</option>
                <option value="Noida">Noida &amp; Expressway</option>
                <option value="Gurugram">Gurugram</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bengaluru">Bengaluru</option>
              </select>
            </label>

            <label className="flex flex-col gap-1 rounded-xl border border-surface-border bg-surface-muted/70 px-3.5 py-2.5 lg:col-span-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Max Budget
              </span>
              <select
                value={maxBudget}
                onChange={(e) => onBudgetChange(e.target.value)}
                className="bg-transparent text-sm font-semibold text-navy-900 outline-none"
              >
                <option value="any">Any Budget</option>
                <option value="1.5">Up to ₹1.5 Cr</option>
                <option value="3">Up to ₹3.0 Cr</option>
                <option value="5">Up to ₹5.0 Cr</option>
                <option value="10">₹5 Cr+ Ultra-Luxury</option>
              </select>
            </label>

            <div className="flex items-stretch sm:col-span-2 lg:col-span-4">
              <button
                type="button"
                onClick={onSearchSubmit}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                <Search className="h-4 w-4" />
                Search Verified Projects
              </button>
            </div>
          </div>
        </div>

        {/* Hero Micro-Trust Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-medium text-slate-200 sm:text-sm">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gold-400" />
            Zero Brokerage Advisory
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            100% RERA Compliant Shortlists
          </span>
          <span className="inline-flex items-center gap-2">
            <Building2 className="h-4 w-4 text-brand-200" />
            Direct Developer Pricing
          </span>
        </div>
      </div>
    </section>
  );
}
