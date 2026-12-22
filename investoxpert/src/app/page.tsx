import { HomeClientShell } from "@/components/HomeClientShell";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyInvestoXpert } from "@/components/sections/WhyInvestoXpert";
import { DevelopersStrip } from "@/components/sections/DevelopersStrip";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { Footer } from "@/components/sections/Footer";
import { getHomepageData } from "@/lib/data-service";
import { formatISTTimestamp } from "@/lib/formatters";

/**
 * Forces Server-Side Rendering (SSR) on every incoming request in Next.js App Router.
 * The page HTML is generated dynamically on the server with fresh snapshot metadata,
 * improving SEO, First Contentful Paint (FCP), and initial payload accuracy.
 */
/**
 * Forces Server-Side Rendering (SSR) on every incoming request in Next.js App Router.
 * The page HTML is generated dynamically on the server with fresh snapshot metadata,
 * improving SEO, First Contentful Paint (FCP), and initial payload accuracy.
 */
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getHomepageData();
  const renderedAtFormatted = formatISTTimestamp(data.renderedAt);

  return (
    <HomeClientShell
      projects={data.projects}
      cities={data.cities}
      blogs={data.blogs}
      renderedAtFormatted={renderedAtFormatted}
      marketSnapshotId={data.marketSnapshotId}
      statsSlot={<StatsStrip stats={data.stats} />}
      servicesSlot={<ServicesSection services={data.services} />}
      whyUsSlot={<WhyInvestoXpert />}
      developersSlot={<DevelopersStrip developers={data.developers} />}
      testimonialsSlot={<TestimonialsSection testimonials={data.testimonials} />}
      footerSlot={<Footer renderedAtFormatted={renderedAtFormatted} />}
    />
  );
}
