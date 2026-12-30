import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* TotalHome Care: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-10");
export const to = sitePaths("home-service-10");

export const info: SiteInfo = {
  business: "TotalHome Care",
  legalName: "TotalHome Services Pvt. Ltd.",
  industry: "home-services",
  address: "Koramangala 5th Block, Bengaluru 560095",
  city: "Bengaluru",
  phone: "+91 80 4719 3300",
  email: "care@totalhome.in",
  hours: [["Home managers", "8 am – 10 pm, every day"], ["Visits", "8 am – 8 pm"], ["Cities", "Bengaluru, Pune, Hyderabad"]],
  updated: "1 December 2026",
  deposit: "Plans are billed monthly or yearly in advance. Replacement parts are billed at cost, with the invoice shown.",
};

export const links = [
  { label: "Plans", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "essentials",
    name: "Essentials",
    tag: "₹799 a month",
    photo: p.gallery[0],
    line: "For apartments: AC services, callouts and pest control.",
    lead: "Essentials covers the basics for an apartment: two AC services a year, plumbing and electrical callouts whenever you need them and pest control twice a year, with a 48-hour response.",
    facts: [["Monthly", "₹799"], ["Yearly", "₹7,990"], ["AC services", "2 a year"], ["Response", "48 hours"]],
    faq: [["Is there a lock-in?", "No, monthly plans can be cancelled any time."], ["How many ACs are covered?", "Up to two; more can be added."]],
  },
  {
    slug: "complete",
    name: "Complete",
    tag: "₹1,499 a month",
    photo: p.s.cleaning,
    line: "Most popular: adds quarterly deep cleans, RO and chimney service.",
    lead: "Complete includes everything in Essentials, plus four AC services a year, a deep clean every quarter, RO and chimney servicing and a 24-hour response.",
    facts: [["Monthly", "₹1,499"], ["Yearly", "₹14,990"], ["Deep clean", "Every quarter"], ["Response", "24 hours"]],
    faq: [["Can I upgrade from Essentials?", "Yes, any time; we adjust the bill pro rata."], ["Is the deep clean the whole home?", "Yes."]],
  },
  {
    slug: "villa",
    name: "Villa",
    tag: "₹2,799 a month",
    photo: p.cta,
    line: "For independent homes: adds garden visits, tank cleaning and painting touch-ups.",
    lead: "Villa includes everything in Complete, plus a monthly garden visit, water-tank cleaning, a yearly painting touch-up and same-day response.",
    facts: [["Monthly", "₹2,799"], ["Yearly", "₹27,990"], ["Garden", "Monthly visit"], ["Response", "Same day"]],
    faq: [["Is the painting touch-up the whole house?", "No, it covers scuffs and patches, not a full repaint."], ["Do you clean overhead and underground tanks?", "Yes."]],
  },
  {
    slug: "home-check",
    name: "Free home check",
    tag: "Free",
    photo: p.about,
    line: "A technician inspects your home and recommends the right plan.",
    lead: "Before you choose a plan, a technician visits to inspect plumbing, wiring, earthing and appliances, notes anything urgent and recommends the plan that fits your home. There's no charge and no obligation.",
    facts: [["Price", "Free"], ["Time", "About 45 minutes"], ["Covers", "Plumbing, wiring, earthing, appliances"], ["Obligation", "None"]],
    faq: [["What if something urgent is found?", "We'll tell you and quote for it, whether or not you join."], ["Do I need to be home?", "Yes, or someone who can show the technician around."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Plans": [["Is there a lock-in?", "Monthly plans have no lock-in. Yearly plans can be cancelled with a pro-rata refund after 3 months."], ["Which cities?", "Bengaluru, Pune and Hyderabad."]],
  "Repairs": [["What if something breaks between visits?", "Raise a request in the app. Callouts are included on every plan, with response times by plan."], ["Are parts and materials included?", "Consumables like gas top-ups and pest chemicals are included. Replacement parts are billed at cost, with the invoice shown."]],
  "Support": [["How do I reach someone?", "Chat with a home manager in the app or call us, 8 am – 10 pm daily."]],
};
