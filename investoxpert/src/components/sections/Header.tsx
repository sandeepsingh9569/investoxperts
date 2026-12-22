"use client";

import { useEffect, useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

interface HeaderProps {
  onOpenConsultation: (context?: { project?: string; city?: string }) => void;
}

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Cities", href: "#cities" },
  { label: "Services", href: "#services" },
  { label: "EMI Planner", href: "#emi-calculator" },
  { label: "Insights", href: "#insights" },
];

export function Header({ onOpenConsultation }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-150 ${
        scrolled
          ? "border-b border-surface-border bg-white shadow-sm"
          : "border-b border-white/10 bg-navy-950/95 backdrop-blur-md"
      }`}
    >
      <div className="container-ix flex h-[74px] items-center justify-between gap-4">
        <Logo variant={scrolled ? "dark" : "light"} />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-150 ${
                scrolled
                  ? "text-slate-600 hover:text-brand-600"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+919880083870"
            className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
              scrolled
                ? "text-navy-900 hover:bg-surface-muted"
                : "text-slate-200 hover:bg-white/10 hover:text-white"
            }`}
          >
            <PhoneCall className="h-3.5 w-3.5 text-brand-500" />
            <span>+91 98800 83870</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className="rounded-xl bg-brand-500 px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600"
          >
            Free Consultation
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition lg:hidden ${
            scrolled
              ? "border border-surface-border text-navy-900 hover:bg-surface-muted"
              : "border border-white/20 text-white hover:bg-white/10"
          }`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-surface-border bg-white px-4 pb-6 pt-4 shadow-lg lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-navy-900 transition hover:bg-surface-muted hover:text-brand-600"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-surface-border pt-4">
            <a
              href="tel:+919880083870"
              className="flex items-center justify-center gap-2 rounded-xl border border-surface-border py-2.5 text-sm font-semibold text-navy-900"
            >
              <PhoneCall className="h-4 w-4 text-brand-500" />
              +91 98800 83870
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenConsultation();
              }}
              className="rounded-xl bg-brand-500 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
