import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* BuildRight Renovations: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-06");
export const to = sitePaths("home-service-06");

export const info: SiteInfo = {
  business: "BuildRight Renovations",
  legalName: "BuildRight Renovations Pvt. Ltd.",
  industry: "home-services",
  address: "Plot 18, Sector 44, Gurugram 122003",
  city: "Gurugram",
  phone: "+91 124 411 7700",
  email: "projects@buildright.in",
  hours: [["Office", "Mon – Sat, 9:30 am – 6:30 pm"], ["Site visits", "Within 48 hours of booking"], ["Site work", "As per society rules"]],
  updated: "1 December 2026",
  deposit: "10% on booking, then payments tied to demolition, civil work, finishing and handover, as set out in your contract.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "kitchen-renovation",
    name: "Kitchen renovation",
    tag: "From ₹3.8 lakh",
    photo: p.about,
    line: "Modular kitchens with new plumbing, electrical points and counters.",
    lead: "We strip out the old kitchen, redo plumbing and electrical points where needed, fit modular cabinets, a stone or quartz counter, a sink and a chimney, and tile the walls. Most kitchens are done in three to four weeks.",
    facts: [["From", "₹3.8 lakh"], ["Time", "3–4 weeks"], ["Includes", "Cabinets, counter, plumbing, electrical"], ["Warranty", "2 years workmanship"]],
    faq: [["Can we use the kitchen during the work?", "No, plan for three to four weeks without it."], ["Do you supply appliances?", "We fit the hob and chimney you choose and can buy them for you."]],
  },
  {
    slug: "bathroom-remodel",
    name: "Bathroom remodel",
    tag: "From ₹1.6 lakh",
    photo: p.gallery[5],
    line: "Waterproofing, new plumbing, tiles and fittings, done in about two weeks.",
    lead: "Most bathroom problems start with failed waterproofing. We break down to the base, waterproof the floor and wet walls, test it with a water-hold test, then redo the plumbing, tiles and fittings.",
    facts: [["From", "₹1.6 lakh"], ["Time", "About 2 weeks"], ["Waterproofing", "Tested before tiling"], ["Warranty", "2 years workmanship"]],
    faq: [["Will it leak into the flat below?", "That's why we test the waterproofing before tiling."], ["Can I choose my own tiles?", "Yes, or choose from our samples."]],
  },
  {
    slug: "full-home-renovation",
    name: "Full-home renovation",
    tag: "From ₹1,450 / sq ft",
    photo: p.hero,
    line: "Civil, plumbing, electrical and finishes to a 12-week timeline.",
    lead: "A full-home renovation covers layout changes, waterproofing, plumbing, rewiring, flooring, false ceilings, carpentry and painting. It follows our 12-week timeline with one project manager, a fixed-price contract and payments tied to finished stages.",
    facts: [["From", "₹1,450 / sq ft"], ["Time", "About 12 weeks"], ["Payments", "10% booking, then by milestone"], ["Warranty", "2 years workmanship"]],
    faq: [["Can we live at home during the renovation?", "For single-room jobs, yes. For full-home work we phase rooms or suggest 4 to 6 weeks away during demolition."], ["Who handles society permissions?", "We do: the NOC, work-hour rules and debris removal permits."]],
  },
  {
    slug: "custom-carpentry",
    name: "Custom carpentry",
    tag: "From ₹1,850 / sq ft",
    photo: p.gallery[0],
    line: "Wardrobes, TV units, beds and storage made to measure.",
    lead: "Our carpenters build wardrobes, TV units, beds, study tables and storage to measure, in plywood with laminate, veneer or lacquer finishes, with soft-close hardware.",
    facts: [["From", "₹1,850 / sq ft"], ["Material", "Plywood, BWR in wet areas"], ["Finishes", "Laminate, veneer, lacquer"], ["Hardware", "Soft-close"]],
    faq: [["Is it made on site or in a factory?", "Carcasses are factory-cut for accuracy and assembled on site."], ["How is it priced?", "By the square foot of front area."]],
  },
  {
    slug: "waterproofing",
    name: "Waterproofing",
    tag: "Quoted after survey",
    photo: p.gallery[4],
    line: "Terraces, bathrooms and damp walls, fixed at the source.",
    lead: "Damp patches and leaks have a source. We find it, whether a terrace, a bathroom floor, a pipe or an external wall, and treat it with the right system, then repair the plaster and paint.",
    facts: [["Price", "Quoted after survey"], ["Areas", "Terraces, bathrooms, walls"], ["Best time", "Before the monsoon"], ["Warranty", "As per the system used"]],
    faq: [["Can you waterproof without breaking tiles?", "Sometimes, with injection grouting; we'll tell you after the survey."], ["When should it be done?", "Ideally between February and May."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Planning": [["Can we live at home during the renovation?", "For single-room jobs, yes. For full-home work we phase rooms or recommend 4 to 6 weeks away during demolition."], ["Who handles society permissions?", "We do: the NOC application, work-hour rules and debris removal permits."]],
  "Payments": [["How are payments structured?", "Milestone-based: 10% on booking, then payments tied to demolition, civil, finishing and handover."]],
  "After handover": [["What does the warranty cover?", "Workmanship for two years: if something we built fails, we fix it."]],
};
