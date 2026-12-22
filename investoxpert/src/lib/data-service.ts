import type {
  BlogPost,
  CityInfo,
  DeveloperPartner,
  HomepagePayload,
  Project,
  ServiceItem,
  StatItem,
  TestimonialItem,
} from "@/types/property";

export const STATS: StatItem[] = [
  {
    value: "2016",
    label: "Advisory Legacy",
    detail: "Founded by Vishal Raheja",
  },
  {
    value: "10+",
    label: "Strategic Offices",
    detail: "Across NCR, West & South India",
  },
  {
    value: "500+",
    label: "Property Advisors",
    detail: "Zero-pressure expert guidance",
  },
  {
    value: "25,000+",
    label: "Happy Families",
    detail: "End-to-end RERA-verified deals",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "ix-01",
    slug: "godrej-woods-sector-43-noida",
    title: "Godrej Urban Crest",
    developer: "Godrej Properties",
    location: "Sector 43, Central Noida",
    city: "Noida",
    category: "Residential",
    status: "New Launch",
    priceCrore: 2.35,
    priceLabel: "₹2.35 Cr*",
    configuration: "3 & 4 BHK Residences",
    areaSqFt: "1,850 – 2,980 sq.ft.",
    reraId: "UPRERAPRJ498210",
    roiEstimate: "14–18% est. CAGR",
    possession: "Dec 2028",
    featured: true,
    image: "/images/project-noida.jpg",
    highlights: [
      "Low-density landscaped podium with forest-inspired walkways",
      "Direct connectivity to Noida–Greater Noida Expressway & DND Flyway",
      "Double-height sky clubhouse, infinity lap pool & EV charging bays",
      "RERA registered with transparent milestone-linked payment plan",
    ],
    description:
      "Curated for families seeking central Noida connectivity without compromising on open greens. Featuring generous wrap-around balconies, sunlit corner layouts, and concierge-managed amenities.",
  },
  {
    id: "ix-02",
    slug: "m3m-meridian-golf-course-ext-gurugram",
    title: "Meridian Golf Residences",
    developer: "M3M India",
    location: "Golf Course Ext. Rd, Sector 65",
    city: "Gurugram",
    category: "Residential",
    status: "Under Construction",
    priceCrore: 4.1,
    priceLabel: "₹4.10 Cr*",
    configuration: "3.5 & 4.5 BHK Ultra-Luxury",
    areaSqFt: "2,640 – 3,750 sq.ft.",
    reraId: "RC/REP/HARERA/GGM/714",
    roiEstimate: "16–20% est. CAGR",
    possession: "Mar 2028",
    featured: true,
    image: "/images/project-gurugram.jpg",
    highlights: [
      "Private elevator lobby opening directly into living foyer",
      "12 mins to CyberHub and 25 mins to IGI Airport Terminal 3",
      "VRV air-conditioning, Italian marble flooring & smart home automation",
      "High rental demand from CXOs and Fortune 500 executives",
    ],
    description:
      "An architectural landmark on Gurugram’s Golf Course Extension corridor blending resort-caliber wellness decks with effortless access to corporate campuses, international schools, and fine dining.",
  },
  {
    id: "ix-03",
    slug: "signature-corporate-arcade-noida-136",
    title: "One Expressway Arcade",
    developer: "ATS & Partners",
    location: "Sector 136, Noida Expressway",
    city: "Noida",
    category: "Commercial",
    status: "Ready to Move",
    priceCrore: 0.95,
    priceLabel: "₹95 Lac*",
    configuration: "High-Street Retail & Offices",
    areaSqFt: "620 – 2,400 sq.ft.",
    reraId: "UPRERAPRJ112945",
    roiEstimate: "8.5% rental yield",
    possession: "Ready to Move",
    featured: true,
    image: "/images/hero-skyline.jpg",
    highlights: [
      "Grade-A commercial tower along the 6-lane Noida Expressway",
      "Surrounded by 40,000+ IT professionals and thriving residential catchments",
      "Double-height anchor retail frontage with dedicated drop-off plaza",
      "Pre-leased investment suites available with 3-year lock-in",
    ],
    description:
      "Built for discerning yield-focused investors and fast-growing enterprises. Enjoy immediate rental cash flows, LEED-certified efficiency, and strong appreciation potential near Sector 137 Metro.",
  },
  {
    id: "ix-04",
    slug: "prestige-bayview-worli-mumbai",
    title: "Bayview Horizon Towers",
    developer: "Prestige Group",
    location: "Worli Sea Face, South Mumbai",
    city: "Mumbai",
    category: "Residential",
    status: "New Launch",
    priceCrore: 6.8,
    priceLabel: "₹6.80 Cr*",
    configuration: "3 & 4 BHK Sea-Facing",
    areaSqFt: "2,120 – 3,480 sq.ft.",
    reraId: "P51900051890",
    roiEstimate: "12–15% est. CAGR",
    possession: "Jun 2029",
    featured: true,
    image: "/images/project-mumbai.jpg",
    highlights: [
      "Unobstructed Arabian Sea vistas from 15th floor onwards",
      "5 mins to Bandra-Worli Sea Link & upcoming Coastal Road exit",
      "Rooftop infinity deck, private cinema & curated art lobby",
      "Dedicated NRI acquisition desk with FEMA-compliant assistance",
    ],
    description:
      "Elevated coastal living crafted for global Indians and South Mumbai connoisseurs. Every residence pairs panoramic ocean horizons with timeless craftsmanship and private hospitality services.",
  },
  {
    id: "ix-05",
    slug: "sohna-green-meadows-plots-gurugram",
    title: "Emerald Greens Villa Plots",
    developer: "Birla Estates",
    location: "Sohna Road South, Gurugram",
    city: "Gurugram",
    category: "Plots",
    status: "Ready to Move",
    priceCrore: 1.45,
    priceLabel: "₹1.45 Cr*",
    configuration: "Freehold Residential Plots",
    areaSqFt: "160 – 300 sq.yds.",
    reraId: "RC/REP/HARERA/GGM/682",
    roiEstimate: "18–22% est. CAGR",
    possession: "Immediate Registry",
    featured: true,
    image: "/images/project-plots.jpg",
    highlights: [
      "Underground utilities, 24m palm-lined avenues & solar street lighting",
      "Seamless access to Delhi–Mumbai Expressway (NE-4)",
      "Gated community with boutique clubhouse, jogging track & kids zone",
      "Stilt + 4 floor construction approval with clear freehold title",
    ],
    description:
      "Rare freehold plotted development set against the serene Aravalli foothills. Ideal for designing a bespoke family villa or holding a high-appreciation land asset in South Gurugram.",
  },
  {
    id: "ix-06",
    slug: "sobha-horizon-whitefield-bengaluru",
    title: "Horizon Tech Park Suites",
    developer: "Sobha Limited",
    location: "Whitefield IT Corridor, Bengaluru",
    city: "Bengaluru",
    category: "Commercial",
    status: "Under Construction",
    priceCrore: 1.25,
    priceLabel: "₹1.25 Cr*",
    configuration: "Managed Offices & Retail",
    areaSqFt: "850 – 3,200 sq.ft.",
    reraId: "PRM/KA/RERA/1251/446",
    roiEstimate: "9.1% rental yield",
    possession: "Sep 2027",
    featured: true,
    image: "/images/advisory-office.jpg",
    highlights: [
      "Walking distance to Purple Line Metro extension in Whitefield",
      "Smart coworking & executive floorplates with high occupancy outlook",
      "Zero-hassle managed leasing desk for domestic & NRI owners",
      "Backed by one of South India’s most trusted engineering developers",
    ],
    description:
      "Capitalize on Bengaluru’s resilient tech-office absorption with thoughtfully designed Grade-A commercial units offering institutional-grade maintenance and long-term lease visibility.",
  },
];

export const CITIES: CityInfo[] = [
  {
    name: "Noida",
    region: "Delhi-NCR",
    projectsCount: 68,
    avgPriceRange: "₹95 Lac – ₹6.5 Cr",
    image: "/images/project-noida.jpg",
  },
  {
    name: "Gurugram",
    region: "Delhi-NCR",
    projectsCount: 84,
    avgPriceRange: "₹1.4 Cr – ₹12 Cr",
    image: "/images/project-gurugram.jpg",
  },
  {
    name: "Mumbai",
    region: "Maharashtra",
    projectsCount: 52,
    avgPriceRange: "₹2.2 Cr – ₹18 Cr",
    image: "/images/project-mumbai.jpg",
  },
  {
    name: "Bengaluru",
    region: "South India",
    projectsCount: 47,
    avgPriceRange: "₹1.1 Cr – ₹7.5 Cr",
    image: "/images/hero-skyline.jpg",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    title: "Data-Backed Property Advisory",
    description:
      "Unbiased micro-market research, historical price trends, and developer due diligence before you shortlist a single home.",
    icon: "compass",
    tag: "Core Advisory",
  },
  {
    id: "srv-2",
    title: "Tailored ROI & Investment Strategy",
    description:
      "Custom asset allocation across residential, pre-leased commercial, and plotted land aligned with your budget and horizon.",
    icon: "trendingUp",
    tag: "Wealth Growth",
  },
  {
    id: "srv-3",
    title: "NRI Real Estate Desk",
    description:
      "End-to-end virtual walkthroughs, FEMA-compliant documentation, power-of-attorney support, and tenant management.",
    icon: "globe",
    tag: "Global Clients",
  },
  {
    id: "srv-4",
    title: "Legal & RERA Verification",
    description:
      "Every project we recommend undergoes independent title scrutiny, RERA compliance tracking, and escrow validation.",
    icon: "shieldCheck",
    tag: "100% Verified",
  },
  {
    id: "srv-5",
    title: "Home Loan & Financing Support",
    description:
      "Negotiated interest rates and fast-track approvals through leading PSU and private sector banking partners.",
    icon: "landmark",
    tag: "Easy Finance",
  },
  {
    id: "srv-6",
    title: "Post-Purchase & Handover Care",
    description:
      "Continued assistance from agreement registry and possession inspection through leasing and interior consultations.",
    icon: "key",
    tag: "Lifecycle Care",
  },
];

export const DEVELOPERS: DeveloperPartner[] = [
  { name: "Godrej Properties", cityFocus: "Pan-India", initials: "GP" },
  { name: "Prestige Group", cityFocus: "South & West", initials: "PG" },
  { name: "M3M India", cityFocus: "Gurugram & Noida", initials: "M3" },
  { name: "Birla Estates", cityFocus: "NCR & Mumbai", initials: "BE" },
  { name: "Sobha Limited", cityFocus: "Bengaluru & NCR", initials: "SL" },
  { name: "ATS Infrastructure", cityFocus: "Delhi-NCR", initials: "AT" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Rajesh Malhotra",
    role: "VP Engineering",
    city: "Gurugram",
    quote:
      "InvestoXpert stood out because they never pushed inventory. Their team compared 4 micro-markets with actual appreciation data and helped us negotiate a clean deal on Golf Course Extension Road.",
    propertyBought: "3.5 BHK, Sector 65 Gurugram",
    rating: 5,
  },
  {
    id: "t-2",
    name: "Ananya Deshmukh",
    role: "NRI Investor",
    city: "Singapore → Mumbai",
    quote:
      "Buying property remotely from Singapore felt daunting until their NRI desk handled live video site visits, RERA checks, and banking formalities seamlessly. Truly transparent consulting.",
    propertyBought: "3 BHK Sea-Facing, Worli Mumbai",
    rating: 5,
  },
  {
    id: "t-3",
    name: "Vikramaditya Kapoor",
    role: "Founder & Entrepreneur",
    city: "Noida",
    quote:
      "Their commercial investment advisory helped me diversify into a pre-leased Expressway retail suite delivering steady rental yield. Clear paperwork and responsive post-purchase support.",
    propertyBought: "Commercial Suite, Sector 136 Noida",
    rating: 5,
  },
];

export const BLOGS: BlogPost[] = [
  {
    id: "b-1",
    title: "Noida Expressway vs. Dwarka Expressway: 2026 Growth & Yield Outlook",
    category: "Market Report",
    date: "Dec 12, 2026",
    readTime: "6 min read",
    excerpt:
      "A data-driven comparison of airport connectivity, upcoming metro corridors, and capital appreciation potential across NCR’s two fastest-moving belts.",
    image: "/images/project-noida.jpg",
  },
  {
    id: "b-2",
    title: "Complete NRI Checklist for Buying RERA-Approved Property in India",
    category: "NRI Desk",
    date: "Dec 04, 2026",
    readTime: "5 min read",
    excerpt:
      "Everything overseas Indians need to know about NRE/NRO accounts, TDS compliance, repatriation rules, and power-of-attorney execution.",
    image: "/images/project-mumbai.jpg",
  },
  {
    id: "b-3",
    title: "Pre-Leased Commercial Retail vs. Residential: Where Should You Invest?",
    category: "Investment Guide",
    date: "Nov 26, 2026",
    readTime: "7 min read",
    excerpt:
      "Compare rental yields, maintenance overhead, tenant lock-in stability, and long-term liquidity to structure a balanced real estate portfolio.",
    image: "/images/project-gurugram.jpg",
  },
];

/**
 * Simulated server-side data loader used by the SSR App Router homepage.
 * In production, replace these static arrays with live CMS / database fetches
 * (e.g., PostgreSQL, Prisma, or REST API calls with `cache: "no-store"`).
 */
export async function getHomepageData(): Promise<HomepagePayload> {
  const now = new Date();
  const snapshotId = `IX-${now.getUTCFullYear()}${String(
    now.getUTCMonth() + 1
  ).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}-${String(
    now.getUTCHours()
  ).padStart(2, "0")}${String(now.getUTCMinutes()).padStart(2, "0")}`;

  return {
    renderedAt: now.toISOString(),
    marketSnapshotId: snapshotId,
    stats: STATS,
    projects: PROJECTS,
    cities: CITIES,
    services: SERVICES,
    developers: DEVELOPERS,
    testimonials: TESTIMONIALS,
    blogs: BLOGS,
  };
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return PROJECTS.find((p) => p.slug === slug);
}
