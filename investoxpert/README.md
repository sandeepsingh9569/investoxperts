# InvestoXpert Homepage — Next.js App Router & SSR Assignment

A responsive, production-structured real estate advisory homepage built for the **InvestoXpert** frontend technical assignment using **Next.js (App Router)**, **TypeScript**, **JavaScript**, and **Tailwind CSS**.

> **Design Note:** Direct API read access to the provided Figma file (`Investoxpert-Final`, key `JQF99N8wqdjJP60cE1ZOCs`) was restricted by permissions on the connected Figma account during development. Accordingly, the homepage was crafted around InvestoXpert's real-world corporate identity, services, cities, offices (Noida HQ & Gurugram), and visual hierarchy. Once Figma access or exported screenshots are supplied, colors, typography, and assets can be fine-tuned 1:1 with zero architectural changes.

---

## Key Features

- **Responsive Across Desktop, Tablet & Mobile** — Mobile-first Tailwind grid layout tested from `375px` mobile through `768px` tablet to `1440px+` desktop viewports with a responsive slide-down navigation drawer.
- **Interactive Property Search & Filtering** — Filter RERA-verified listings live by **Category** (`Residential`, `Commercial`, `Plots`), **City** (`Noida`, `Gurugram`, `Mumbai`, `Bengaluru`), and **Max Budget** right from the hero console, city cards, or section tabs.
- **Interactive Home Loan EMI Calculator** — Live slider-based reducing-balance EMI estimator powered by a reusable pure JavaScript helper module (`src/lib/formatters.js`).
- **Dynamic Project Detail Route** — Clicking **View Details** on any project navigates to `/projects/[slug]`, rendered dynamically on the server via the Next.js App Router.
- **Consultation Lead Capture Modal + API Route Handler** — Interactive callback modal wired to `POST /api/consultation` with server-side input validation and generated reference IDs.
- **Accessible & Motion-Safe** — Semantic HTML landmarks, ARIA labels, Escape-key modal handling, keyboard focus rings, and full `prefers-reduced-motion` support.
- **Local High-Resolution Architectural Imagery** — All visual assets are bundled locally inside `public/images/` (no broken external stock URLs).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | **Next.js 15** (App Router) |
| Languages | **TypeScript** (`.ts` / `.tsx`) + **JavaScript** (`.js` utilities & `.mjs` config) |
| Styling | **Tailwind CSS 3.4** with custom InvestoXpert design tokens |
| Icons & Fonts | `lucide-react`, `next/font/google` (`Inter` + `Plus Jakarta Sans`) |
| Rendering | Server-Side Rendering (**SSR**) + Server/Client Component composition |

---

## Understanding SSR & Next.js App Router

This project explicitly demonstrates how **Server-Side Rendering (SSR)** and the **Next.js App Router** work together:

1. **App Router File Conventions (`src/app/`):**
   - `layout.tsx` — Root Server Component defining shared metadata, fonts, and page shell.
   - `page.tsx` — Homepage Server Component rendered on every incoming request.
   - `projects/[slug]/page.tsx` — Dynamic route segment rendering full details for each property.
   - `api/consultation/route.ts` — Server-side Route Handler (`POST`) validating and processing enquiry payloads.
   - `loading.tsx` & `not-found.tsx` — Built-in App Router streaming skeleton and 404 fallback UI.

2. **Server-Side Rendering (`export const dynamic = "force-dynamic"`):**
   - By exporting `dynamic = "force-dynamic"` in `src/app/page.tsx` and `src/app/projects/[slug]/page.tsx`, Next.js renders complete HTML on the server for every request instead of shipping an empty shell or relying on stale build-time static HTML.
   - The hero badge and footer visibly display the live **IST server render timestamp** and **SSR snapshot ID** (`IX-YYYYMMDD-HHMM`) generated inside `getHomepageData()`.
   - Benefits: faster **First Contentful Paint (FCP)**, strong **SEO crawlability** for property listings, and fresh server data on every visit.

3. **Server vs. Client Component Boundary (Slot Pattern):**
   - **Server Components (zero client JS shipped):** `StatsStrip`, `ServicesSection`, `WhyInvestoXpert`, `DevelopersStrip`, `TestimonialsSection`, and `Footer`.
   - **Client Components (`"use client"`):** `Header`, `HeroSection`, `FeaturedProjects`, `CitiesSection`, `EmiCalculator`, `InsightsSection`, `ConsultationModal`, and `HomeClientShell`.
   - Pure Server Components are passed into `HomeClientShell` as `ReactNode` slots so interactive filtering and modals never force static content into the client JavaScript bundle.

---

## Project Structure

```text
investoxpert-homepage/
├── public/
│   └── images/                  # Local architectural photography
├── src/
│   ├── app/
│   │   ├── api/consultation/
│   │   │   └── route.ts         # App Router POST API handler
│   │   ├── projects/[slug]/
│   │   │   └── page.tsx         # Dynamic SSR project detail route
│   │   ├── globals.css          # Tailwind base & utility tokens
│   │   ├── layout.tsx           # Root layout, fonts & SEO metadata
│   │   ├── loading.tsx          # Streaming skeleton fallback
│   │   ├── not-found.tsx        # Custom 404 page
│   │   └── page.tsx             # Main SSR homepage
│   ├── components/
│   │   ├── HomeClientShell.tsx  # Client state orchestrator w/ RSC slots
│   │   ├── sections/            # Modular page sections (Header, Hero, etc.)
│   │   └── ui/                  # Shared UI (Logo, ConsultationModal)
│   ├── lib/
│   │   ├── data-service.ts      # Server-side data loader (TS)
│   │   └── formatters.js        # INR, EMI & IST formatters (JS)
│   └── types/
│       └── property.ts          # Domain TypeScript interfaces
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `18.18+` (developed on `v24.12.0`)
- **npm** `9+`

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/investoxpert-homepage.git
cd investoxpert-homepage

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev        # Start local dev server
npm run typecheck  # Run strict TypeScript type checking
npm run lint       # Run Next.js ESLint checks
npm run build      # Create optimized production build
npm run start      # Serve production build locally
```

---

## Implementation Highlights & Next Steps

- **TypeScript + JavaScript Balance:** Core components, routes, and data interfaces use strict TypeScript, while pure financial math and formatting helpers (`src/lib/formatters.js`) demonstrate clean JSDoc-typed JavaScript interoperability.
- **Future Production Enhancements:**
  - Connect `src/lib/data-service.ts` to a live CMS / PostgreSQL database with tag-based revalidation where appropriate.
  - Wire `POST /api/consultation` to a CRM (HubSpot / Zoho) and email notification service.
  - Apply exact Figma tokens, icons, and copy directly once design file permissions are enabled.
