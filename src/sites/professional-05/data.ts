import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Frame & Light Studio: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-05");
export const to = sitePaths("professional-05");

export const info: SiteInfo = {
  business: "Frame & Light Studio",
  legalName: "Frame & Light Studio",
  industry: "professional-services",
  address: "Pali Naka, Bandra West, Mumbai 400050",
  city: "Mumbai",
  phone: "+91 98190 44120",
  email: "hello@frameandlight.in",
  hours: [["Studio", "Mon – Sat, 9 am – 8 pm"], ["Shoots", "By booking, 7 days"], ["Enquiries", "Answered within 24 hours"]],
  updated: "1 December 2026",
  deposit: "A 50% advance confirms your shoot date; the balance is due on delivery of the final images.",
};

export const links = [
  { label: "Services & rates", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "portraits",
    name: "Portraits",
    tag: "From ₹18,000",
    photo: p.gallery[0],
    line: "Personal branding, actors' headshots and family portraits.",
    lead: "A relaxed two-hour session in the studio or one location, with help on wardrobe beforehand. You choose your favourites from a preview gallery and receive 25 edited images.",
    facts: [["Price", "₹18,000"], ["Time", "2 hours, 1 location"], ["Images", "25 edited"], ["Delivery", "Preview in 48 hours"]],
    faq: [["Can I bring outfit changes?", "Yes, two or three changes fit comfortably."], ["Is hair and make-up included?", "It can be added; ask us for a quote."]],
  },
  {
    slug: "editorial",
    name: "Editorial",
    tag: "On request",
    photo: p.gallery[5],
    line: "Magazine features and lookbooks, with styling and HMU team.",
    lead: "For magazine features, lookbooks and brand stories, Zoya Merchant leads the concept and brings a stylist, hair and make-up artist and crew as needed.",
    facts: [["Led by", "Zoya Merchant"], ["Includes", "Concept, styling, crew"], ["Usage", "As agreed"], ["Price", "On request"]],
    faq: [["Do you shoot outside Mumbai?", "Yes, anywhere in India and abroad."], ["Can you cast models?", "Yes, through agencies."]],
  },
  {
    slug: "commercial",
    name: "Commercial",
    tag: "On proposal",
    photo: p.gallery[3],
    line: "Campaigns and product imagery, with usage licensed per channel.",
    lead: "Arjun Pillai shoots campaigns, e-commerce and still-life product imagery. We quote by the day with usage rights licensed for the channels you need: web, social, print or outdoor.",
    facts: [["Led by", "Arjun Pillai"], ["Includes", "Campaign and product"], ["Usage", "Licensed per channel"], ["Price", "On proposal"]],
    faq: [["Who owns the images?", "You get a perpetual licence for the agreed use; wider use is quoted separately."], ["Can you shoot on white for e-commerce?", "Yes."]],
  },
  {
    slug: "studio-hire",
    name: "Studio hire",
    tag: "₹4,500 / hour",
    photo: p.s.photography,
    line: "1,800 sq ft daylight studio with a cyc wall and lighting.",
    lead: "Hire our 1,800 sq ft daylight studio for your own shoots. It has a white cyclorama wall, strobe and continuous lighting, a hair and make-up room and space for a small crew.",
    facts: [["Rate", "₹4,500 / hour"], ["Space", "1,800 sq ft"], ["Includes", "Cyc wall, lighting, HMU room"], ["Minimum", "2 hours"]],
    faq: [["Is an assistant included?", "A studio assistant can be booked for an extra fee."], ["Can we film video here?", "Yes."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Shoots": [["When will I get my photos?", "A preview gallery within 48 hours, and final edited images within 10 working days."], ["Do you travel?", "Yes, anywhere in India and abroad. Travel and stay are billed at cost."]],
  "Rights": [["Who owns the images?", "You get a perpetual licence for the agreed use. Wider commercial or advertising use is quoted separately."]],
  "Booking": [["How do I confirm a date?", "With a 50% advance; the balance is due on delivery."]],
};
