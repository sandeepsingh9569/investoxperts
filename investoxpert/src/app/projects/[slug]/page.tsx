import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Maximize2,
  TrendingUp,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ProjectEnquiryButton } from "@/components/sections/ProjectEnquiryButton";
import { Footer } from "@/components/sections/Footer";
import { getProjectBySlug } from "@/lib/data-service";
import { formatISTTimestamp } from "@/lib/formatters";

export const dynamic = "force-dynamic";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const renderedAtFormatted = formatISTTimestamp(new Date().toISOString());

  return (
    <div className="flex min-h-screen flex-col bg-surface-muted">
      <header className="sticky top-0 z-40 border-b border-surface-border bg-white/95 backdrop-blur-md">
        <div className="container-ix flex h-[72px] items-center justify-between">
          <Logo variant="dark" />
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-surface-border px-4 py-2 text-xs font-semibold text-navy-900 transition hover:bg-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Projects
          </Link>
        </div>
      </header>

      <main className="container-ix flex-1 py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-surface-border bg-navy-900 shadow-card">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy-900">
                  {project.status}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold text-gold-400">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {project.reraId}
                </span>
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-xl font-bold text-navy-900">Project Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {project.description}
              </p>

              <h3 className="mt-7 text-lg font-bold text-navy-900">Key Highlights</h3>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-surface-border bg-white p-6 shadow-cardHover sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                {project.developer} • {project.category}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold text-navy-900">{project.title}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="h-4 w-4 text-brand-500" />
                {project.location}
              </p>

              <div className="mt-6 rounded-2xl bg-navy-950 p-5 text-white">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                  Indicative Starting Price
                </p>
                <div className="mt-1 flex items-end justify-between gap-2">
                  <p className="font-display text-3xl font-extrabold">{project.priceLabel}</p>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/90 px-2.5 py-1 text-xs font-semibold">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {project.roiEstimate}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-surface-border bg-surface-muted p-4 text-sm">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Maximize2 className="h-3.5 w-3.5 text-brand-500" />
                    Configuration
                  </p>
                  <p className="mt-1 font-bold text-navy-900">{project.configuration}</p>
                  <p className="text-xs text-slate-500">{project.areaSqFt}</p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <CalendarDays className="h-3.5 w-3.5 text-brand-500" />
                    Possession
                  </p>
                  <p className="mt-1 font-bold text-navy-900">{project.possession}</p>
                  <p className="text-xs text-slate-500">RERA Registered</p>
                </div>
              </div>

              <div className="mt-6">
                <ProjectEnquiryButton projectTitle={project.title} city={project.city} />
              </div>

              <p className="mt-4 text-center text-xs text-slate-500">
                Direct developer pricing • Zero brokerage advisory • SSR dynamic route
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer renderedAtFormatted={renderedAtFormatted} />
    </div>
  );
}
