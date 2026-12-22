import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

interface FooterProps {
  renderedAtFormatted: string;
}

export function Footer({ renderedAtFormatted }: FooterProps) {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-ix py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              InvestoXpert Advisors Pvt. Ltd. is a tech-enabled real estate consultancy helping
              homebuyers, investors, and NRIs make transparent, data-backed property decisions
              since 2016.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a
                href="tel:+919880083870"
                className="flex items-center gap-2.5 text-slate-200 transition hover:text-gold-400"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                +91-98800 83870
              </a>
              <a
                href="mailto:info@investoxpert.com"
                className="flex items-center gap-2.5 text-slate-200 transition hover:text-gold-400"
              >
                <Mail className="h-4 w-4 text-gold-400" />
                info@investoxpert.com
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#projects" className="transition hover:text-white">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="/#cities" className="transition hover:text-white">
                  Major Cities
                </Link>
              </li>
              <li>
                <Link href="/#services" className="transition hover:text-white">
                  Advisory Services
                </Link>
              </li>
              <li>
                <Link href="/#emi-calculator" className="transition hover:text-white">
                  EMI Calculator
                </Link>
              </li>
              <li>
                <Link href="/#insights" className="transition hover:text-white">
                  Market Insights
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Noida Headquarters</h3>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-400">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-400" />
              3rd Floor, Riana Aurelia, Plot 93–94, Sector 136, Noida, Uttar Pradesh – 201305
            </p>
            <p className="mt-3 text-xs text-slate-500">Noida Desk: +91-99******10</p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Gurugram Office</h3>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-400">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-400" />
              Units 912–915, 9th Floor, JMD Megapolis, Badshahpur Sohna Rd, Sector 48, Gurugram –
              122018
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Pan-India presence: Mumbai • Pune • Bengaluru • Hyderabad
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} InvestoXpert Advisors Pvt. Ltd. All rights reserved.
            Illustrative project figures shown for technical demonstration.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>SSR rendered: {renderedAtFormatted} IST</span>
            <Link href="/" className="text-slate-400 transition hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
