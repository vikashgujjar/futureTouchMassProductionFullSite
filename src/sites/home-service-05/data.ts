import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Studio Nest Interiors: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-05");
export const to = sitePaths("home-service-05");

export const info: SiteInfo = {
  business: "Studio Nest Interiors",
  legalName: "Studio Nest Interiors",
  industry: "home-services",
  address: "Pali Hill, Bandra West, Mumbai 400050",
  city: "Mumbai",
  phone: "+91 22 2648 7700",
  email: "hello@studionest.in",
  hours: [["Studio", "Mon – Sat, 10:30 am – 7 pm"], ["Home visits", "By appointment"], ["Workshop", "Bhiwandi, visits by appointment"]],
  updated: "1 December 2026",
  deposit: "Design starts with 10% of the design fee. Furniture and site work are paid in stages set out in your contract.",
};

export const links = [
  { label: "Services & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "full-home",
    name: "Full home",
    tag: "From ₹15 lakh",
    photo: p.about,
    line: "Full design, kitchen, wardrobes, furniture and site supervision for 2–3 BHK homes.",
    lead: "For a full home we design every room, build the kitchen, wardrobes and furniture in our workshop and manage all the site work: carpentry, electrical, painting and false ceilings. You get 3D views of every room before anything is made, and one project manager throughout.",
    facts: [["From", "₹15 lakh (2–3 BHK)"], ["Time", "About 10 weeks for a 2BHK"], ["Design fee", "8–10% of project value"], ["Warranty", "10 years modular, 1 year site work"]],
    faq: [["How long does a 2BHK take?", "About 10 weeks from design sign-off to handover, with furniture made in parallel."], ["Can I reuse existing furniture?", "Yes, we often restore or reupholster pieces and design around them."]],
  },
  {
    slug: "single-room",
    name: "Single room",
    tag: "From ₹4 lakh",
    photo: p.gallery[2],
    line: "A living room, bedroom or study: concept, 3D views, furniture and styling.",
    lead: "If you want to start with one room, we design it fully: layout, a material board, 3D views, furniture made to fit and styling on the day. Bedrooms and living rooms usually take six to eight weeks.",
    facts: [["From", "₹4 lakh"], ["Time", "6–8 weeks"], ["Includes", "3D views, furniture, styling"], ["Revisions", "Two rounds"]],
    faq: [["Can you do one room now and more later?", "Yes, many clients start with one room."], ["Do you handle painting and lights?", "Yes, all the site work for that room."]],
  },
  {
    slug: "kitchens",
    name: "Kitchens",
    tag: "From ₹6 lakh",
    photo: p.gallery[0],
    line: "Islands, tall pantry pull-outs and wet kitchens behind pocket doors.",
    lead: "We design kitchens around how you cook: an island if there's room, tall pantry pull-outs, a separate wet kitchen for heavy cooking, and counters at the right height. Cabinets are made in our workshop and carry a ten-year warranty.",
    facts: [["From", "₹6 lakh"], ["Time", "6–10 weeks"], ["Cabinets", "Made in our workshop"], ["Warranty", "10 years"]],
    faq: [["Do you supply appliances?", "We plan for them and can buy them for you at cost, or fit yours."], ["Can you work in a small kitchen?", "Yes, small kitchens benefit most from good planning."]],
  },
  {
    slug: "custom-furniture",
    name: "Custom furniture",
    tag: "Quoted per piece",
    photo: p.gallery[3],
    line: "Sofas, beds, dining tables and storage made to fit your room.",
    lead: "Our workshop makes sofas, beds, dining tables, crockery units and storage to our designs and your measurements, in solid wood, cane, veneer and fabric you choose from our samples. We also restore and reupholster pieces you want to keep.",
    facts: [["Price", "Quoted per piece"], ["Time", "4–6 weeks"], ["Materials", "Solid wood, cane, veneer, fabric"], ["Restoration", "Available"]],
    faq: [["Can I order furniture without a full project?", "Yes."], ["Can I visit the workshop?", "Yes, by appointment."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Costs": [["What does a project cost?", "Single rooms from ₹4 lakh, kitchens from ₹6 lakh and full homes from ₹15 lakh, excluding civil work. The design fee is 8–10%."], ["How do payments work?", "In stages set out in your contract, starting with 10% of the design fee."]],
  "Timelines": [["How long does a 2BHK take?", "About 10 weeks from design sign-off to handover."]],
  "Warranty": [["Is there a warranty?", "Ten years on modular kitchens and wardrobes, and one year on all site work."]],
};
