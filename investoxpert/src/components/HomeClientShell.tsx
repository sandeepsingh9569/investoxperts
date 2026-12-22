"use client";

import { useState, type ReactNode } from "react";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { CitiesSection } from "@/components/sections/CitiesSection";
import { EmiCalculator } from "@/components/sections/EmiCalculator";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ConsultationModal } from "@/components/ui/ConsultationModal";
import type { BlogPost, CityInfo, Project, PropertyCategory } from "@/types/property";

interface HomeClientShellProps {
  projects: Project[];
  cities: CityInfo[];
  blogs: BlogPost[];
  renderedAtFormatted: string;
  marketSnapshotId: string;
  statsSlot: ReactNode;
  servicesSlot: ReactNode;
  whyUsSlot: ReactNode;
  developersSlot: ReactNode;
  testimonialsSlot: ReactNode;
  footerSlot: ReactNode;
}

/**
 * Coordinates interactive Client Components (filters, search bar, EMI sliders,
 * consultation modal) while accepting pure Server Components as ReactNode slots
 * so static sections remain zero-JS on the client.
 */
export function HomeClientShell({
  projects,
  cities,
  blogs,
  renderedAtFormatted,
  marketSnapshotId,
  statsSlot,
  servicesSlot,
  whyUsSlot,
  developersSlot,
  testimonialsSlot,
  footerSlot,
}: HomeClientShellProps) {
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory | "All">("All");
  const [selectedCity, setSelectedCity] = useState("All");
  const [maxBudget, setMaxBudget] = useState("any");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<{ project?: string; city?: string }>({});

  function openConsultation(context?: { project?: string; city?: string }) {
    setModalContext(context ?? {});
    setModalOpen(true);
  }

  function scrollToProjects() {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSelectCityFromCard(city: string) {
    setSelectedCity(city);
    setSelectedCategory("All");
    setMaxBudget("any");
    scrollToProjects();
  }

  function handleResetFilters() {
    setSelectedCategory("All");
    setSelectedCity("All");
    setMaxBudget("any");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header onOpenConsultation={openConsultation} />

      <main className="flex-1">
        <HeroSection
          selectedCategory={selectedCategory}
          selectedCity={selectedCity}
          maxBudget={maxBudget}
          onCategoryChange={setSelectedCategory}
          onCityChange={setSelectedCity}
          onBudgetChange={setMaxBudget}
          onSearchSubmit={scrollToProjects}
          onOpenConsultation={openConsultation}
          renderedAtFormatted={renderedAtFormatted}
          marketSnapshotId={marketSnapshotId}
        />

        {statsSlot}

        <FeaturedProjects
          projects={projects}
          selectedCategory={selectedCategory}
          selectedCity={selectedCity}
          maxBudget={maxBudget}
          onCategoryChange={setSelectedCategory}
          onResetFilters={handleResetFilters}
          onOpenConsultation={openConsultation}
        />

        <CitiesSection cities={cities} onSelectCity={handleSelectCityFromCard} />

        {servicesSlot}

        {whyUsSlot}

        <EmiCalculator onOpenConsultation={() => openConsultation()} />

        {developersSlot}

        {testimonialsSlot}

        <InsightsSection blogs={blogs} onOpenConsultation={() => openConsultation()} />

        <CtaBanner onOpenConsultation={() => openConsultation()} />
      </main>

      {footerSlot}

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProject={modalContext.project}
        defaultCity={modalContext.city ?? "Noida"}
      />
    </div>
  );
}
