import type { Category, CategorySlug } from "@/types/template";

export const categories: Category[] = [
  {
    slug: "beauty-salons",
    prefix: "beauty-salon",
    name: "Beauty Salons",
    shortName: "Beauty",
    tagline: "Hair, bridal, nails & spa",
    description:
      "Editorial, romantic and avant-garde websites for hair studios, bridal artists, nail bars, skin clinics and day spas.",
    accent: "#e8b4a0",
  },
  {
    slug: "plumbers-electricians",
    prefix: "plumber",
    name: "Plumbers & Electricians",
    shortName: "Trades",
    tagline: "Emergency, residential & commercial",
    description:
      "Conversion-first websites for plumbing, electrical and solar contractors with call-now CTAs, service areas and booking.",
    accent: "#ffd23f",
  },
  {
    slug: "car-workshops",
    prefix: "auto-workshop",
    name: "Car Repair & Auto Workshops",
    shortName: "Auto",
    tagline: "Mechanics, detailing & body shops",
    description:
      "High-octane websites for independent garages, performance specialists, detailing studios and fleet workshops.",
    accent: "#ff6b2c",
  },
  {
    slug: "gyms-fitness",
    prefix: "gym",
    name: "Gyms & Fitness Studios",
    shortName: "Fitness",
    tagline: "Strength, yoga, HIIT & boxing",
    description:
      "Energetic websites for strength gyms, yoga lofts, boxing clubs, pilates studios and personal trainers.",
    accent: "#c6ff3d",
  },
  {
    slug: "boutiques",
    prefix: "boutique",
    name: "Boutiques",
    shortName: "Fashion",
    tagline: "Couture, ethnic, bridal & menswear",
    description:
      "Fashion-week inspired storefronts for designer boutiques, bridal houses, ethnic wear labels and accessory studios.",
    accent: "#d9a5b3",
  },
  {
    slug: "restaurants",
    prefix: "restaurant",
    name: "Independent Restaurants",
    shortName: "Dining",
    tagline: "Fine dining, cafés & street food",
    description:
      "Appetite-led websites for chef-driven restaurants, cafés, patisseries and street-food kitchens with menus and reservations.",
    accent: "#f29e4c",
  },
  {
    slug: "car-rentals",
    prefix: "car-rental",
    name: "Car Rentals",
    shortName: "Rentals",
    tagline: "Self-drive, chauffeur & luxury fleets",
    description:
      "Booking-ready websites for self-drive rentals, chauffeur services, airport transfers and luxury fleets.",
    accent: "#7cc6fe",
  },
  {
    slug: "clinics",
    prefix: "clinic",
    name: "Local Clinics, Pathology Labs & Specialists",
    shortName: "Health",
    tagline: "Clinics, labs, dental & specialists",
    description:
      "Trustworthy, calm websites for family clinics, diagnostic labs, dental studios and specialist practices.",
    accent: "#6fd3c1",
  },
  {
    slug: "home-services",
    prefix: "home-service",
    name: "Home & Commercial Services",
    shortName: "Home",
    tagline: "Cleaning, pest, HVAC & interiors",
    description:
      "Lead-generating websites for cleaning companies, pest control, HVAC, landscaping, interiors and renovation firms.",
    accent: "#9ad17a",
  },
  {
    slug: "b2b-industrial",
    prefix: "b2b",
    name: "B2B Wholesalers & Small Manufacturers",
    shortName: "Industrial",
    tagline: "Manufacturing, wholesale & logistics",
    description:
      "Capability-driven websites for manufacturers, fabricators, wholesalers and logistics partners with RFQ flows.",
    accent: "#ff8f3f",
  },
  {
    slug: "professional-services",
    prefix: "professional",
    name: "Independent Professional Services",
    shortName: "Professional",
    tagline: "Law, finance, architecture & studios",
    description:
      "Authoritative websites for law firms, accountants, architects, consultants and creative studios.",
    accent: "#b8a6ff",
  },
  {
    slug: "coaching-academies",
    prefix: "academy",
    name: "Coaching Centers & Hobby Academies",
    shortName: "Academies",
    tagline: "Exam prep, coding, music & dance",
    description:
      "Enrolment-focused websites for coaching institutes, coding bootcamps, music schools, dance and art academies.",
    accent: "#ffb3d1",
  },
];

export const categoryBySlug = new Map<CategorySlug, Category>(categories.map((c) => [c.slug, c]));

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug as CategorySlug);
}
