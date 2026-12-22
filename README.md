# investoxperts
InvestoXpert – A fully responsive financial investment website homepage developed using Next.js, TypeScript, React.js, and Tailwind CSS, following the provided Figma design with reusable components and a clean, modern UI.

# InvestoXpert – Real Estate & Financial Investment Platform

A modern, fully responsive web application homepage for **InvestoXpert**, built using **Next.js (App Router)**, **TypeScript**, **React**, and **Tailwind CSS**. Developed based on the provided Figma design with a focus on clean architecture, reusable modular components, and Server-Side Rendering (SSR).

---

## Key Features

- **Server-Side Rendering (SSR) & App Router:** Optimized page loading and SEO using Next.js App Router architecture (`src/app`).
- **Modular Component Architecture:** Clean separation of page sections (`HeroSection`, `FeaturedProjects`, `EmiCalculator`, `CitiesSection`, `TestimonialsSection`, etc.) and reusable UI elements (`ConsultationModal`, `Logo`).
- **Interactive EMI Calculator:** Built-in dynamic home loan and investment EMI calculator.
- **Consultation & Enquiry System:** Interactive modal and API route (`/api/consultation`) for property and investment enquiries.
- **Dynamic Project Routing:** Dedicated dynamic routes (`/projects/[slug]`) with custom loading (`loading.tsx`) and 404 (`not-found.tsx`) states.
- **Responsive Design:** Fully adapted across desktop, tablet, and mobile viewports using Tailwind CSS.

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript & JavaScript
- **Styling:** Tailwind CSS
- **Architecture:** Server Components + Client Shell (`HomeClientShell.tsx`)

---

## Folder Structure

```text
investoxpert/
├── public/
│   └── images/                  # Static assets and project visuals
├── src/
│   ├── app/
│   │   ├── api/consultation/    # API endpoint for consultation requests
│   │   ├── projects/[slug]/     # Dynamic project details page
│   │   ├── globals.css          # Global styles & Tailwind directives
│   │   ├── layout.tsx           # Root layout
│   │   ├── loading.tsx          # Global loading UI
│   │   ├── not-found.tsx        # Custom 404 page
│   │   └── page.tsx             # Homepage (SSR entry point)
│   ├── components/
│   │   ├── sections/            # Modular homepage sections (Hero, EMI, Projects, etc.)
│   │   ├── ui/                  # Reusable UI components (Modal, Logo)
│   │   └── HomeClientShell.tsx  # Client-side state & modal wrapper
│   ├── lib/
│   │   ├── data-service.ts      # Data fetching & mock data layer
│   │   └── formatters.js        # Currency & number formatting utilities
│   └── types/
│       └── property.ts          # TypeScript interfaces & types
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Local Setup & Installation

Follow these steps to run the project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```

2. **Navigate to the project directory:**
   ```bash
   cd investoxperts/investoxpert
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Visit `http://localhost:3000` to view the application.
