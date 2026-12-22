"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/types/property";

interface InsightsSectionProps {
  blogs: BlogPost[];
  onOpenConsultation: () => void;
}

const BLOG_FILTERS = ["All", "Market Report", "NRI Desk", "Investment Guide"] as const;

export function InsightsSection({ blogs, onOpenConsultation }: InsightsSectionProps) {
  const [filter, setFilter] = useState<(typeof BLOG_FILTERS)[number]>("All");

  const visibleBlogs =
    filter === "All" ? blogs : blogs.filter((post) => post.category === filter);

  return (
    <section id="insights" className="section-pad bg-white scroll-mt-20">
      <div className="container-ix">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Market Research</span>
            <h2 className="mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
              Insights &amp; Investment Briefings
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Actionable analyses on Indian real estate corridors, taxation, and rental yields from
              our in-house research team.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {BLOG_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === item
                    ? "bg-brand-500 text-white"
                    : "border border-surface-border bg-surface-muted text-slate-600 hover:border-brand-300 hover:text-brand-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {visibleBlogs.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition hover:-translate-y-1 hover:shadow-cardHover"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-brand-600 shadow-sm">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-2.5 text-lg font-bold leading-snug text-navy-900 group-hover:text-brand-600 transition">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 transition group-hover:gap-2.5"
                >
                  Request Full Report
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
