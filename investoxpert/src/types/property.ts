export type PropertyCategory = "Residential" | "Commercial" | "Plots";

export type ProjectStatus = "New Launch" | "Under Construction" | "Ready to Move";

export interface Project {
  id: string;
  slug: string;
  title: string;
  developer: string;
  location: string;
  city: string;
  category: PropertyCategory;
  status: ProjectStatus;
  priceCrore: number;
  priceLabel: string;
  configuration: string;
  areaSqFt: string;
  reraId: string;
  roiEstimate: string;
  possession: string;
  featured: boolean;
  image: string;
  highlights: string[];
  description: string;
}

export interface CityInfo {
  name: string;
  region: string;
  projectsCount: number;
  avgPriceRange: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "compass" | "trendingUp" | "globe" | "shieldCheck" | "landmark" | "key";
  tag: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  propertyBought: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: "Market Report" | "Investment Guide" | "NRI Desk" | "Home Buying";
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export interface DeveloperPartner {
  name: string;
  cityFocus: string;
  initials: string;
}

export interface HomepagePayload {
  renderedAt: string;
  marketSnapshotId: string;
  stats: StatItem[];
  projects: Project[];
  cities: CityInfo[];
  services: ServiceItem[];
  developers: DeveloperPartner[];
  testimonials: TestimonialItem[];
  blogs: BlogPost[];
}
