import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Nova Polymers: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-04");
export const to = sitePaths("b2b-04");

export const info: SiteInfo = {
  business: "Nova Polymers",
  legalName: "Nova Polymers Ltd.",
  industry: "b2b-industrial",
  address: "GIDC Phase III, Vapi 396195",
  city: "Vapi",
  phone: "+91 260 240 6600",
  email: "tech@novapolymers.in",
  hours: [["Office", "Mon – Sat, 9 am – 6 pm"], ["Plant", "24 × 7"], ["Datasheets", "By email within 1 working day"]],
  updated: "1 December 2026",
  deposit: "Payment terms are agreed per account. First orders are usually paid before dispatch.",
};

export const links = [
  { label: "Grades", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "pp-compounds",
    name: "PP compounds",
    tag: "Glass, talc, impact",
    photo: p.gallery[2],
    line: "Glass-filled, talc-filled and impact-modified polypropylene.",
    lead: "Our PP compounds cover glass-filled grades for stiff structural parts, talc-filled grades for dimensional stability and impact-modified grades for bumpers and trims. Typical uses include door trims, under-hood brackets, crates and appliance housings.",
    facts: [["Grades", "NP-PP 20GF, T30, IM"], ["Uses", "Trims, brackets, housings"], ["Minimum", "1 tonne"], ["Samples", "5 kg free"]],
    faq: [["Can you match a colour?", "Yes, our lab matches to your sample or reference."], ["Are food-contact grades available?", "Selected PP grades, with a declaration of conformity on request."]],
  },
  {
    slug: "engineering-nylons",
    name: "Engineering nylons",
    tag: "PA6 & PA66",
    photo: p.s.production,
    line: "Glass-filled, flame-retardant and heat-stabilised nylon.",
    lead: "Nylon 6 and 66 compounds for parts that need strength and heat resistance: 30% glass-filled PA6, halogen-free flame-retardant PA66 for electrical parts and heat-stabilised PA6 for under-hood use.",
    facts: [["Grades", "NP-PA6 30GF, PA66 FR, PA6 HS"], ["Uses", "Electrical, under-hood, structural"], ["Minimum", "1 tonne"], ["Drying", "Guidance on the datasheet"]],
    faq: [["Do nylons need drying?", "Yes; drying conditions are on each datasheet."], ["Is the FR grade halogen-free?", "Yes."]],
  },
  {
    slug: "abs-blends",
    name: "ABS & blends",
    tag: "Gloss, PC/ABS, FR",
    photo: p.s.warehouse,
    line: "High-gloss ABS, PC/ABS alloy and V-0 flame-retardant ABS.",
    lead: "ABS compounds for housings and visible parts: high-gloss ABS for consumer goods, PC/ABS alloy for tougher, heat-resistant parts and V-0 flame-retardant ABS for electrical enclosures.",
    facts: [["Grades", "NP-ABS HG, PC/ABS, ABS FR"], ["Uses", "Housings, enclosures, trims"], ["Minimum", "1 tonne"], ["Colours", "Matched on request"]],
    faq: [["Can you supply pre-coloured?", "Yes, or as natural with a masterbatch."], ["What flammability rating does the FR grade reach?", "V-0 at the thickness shown on the datasheet."]],
  },
  {
    slug: "custom-grades",
    name: "Custom grades",
    tag: "About 21 days",
    photo: p.gallery[1],
    line: "Formulated to your part's target properties, with a pilot lot on your tool.",
    lead: "Send your part's target properties and processing method. Our formulators develop up to three lab iterations, run a 500 kg pilot batch for your moulding trial and scale to commercial supply once you approve the part.",
    facts: [["Time", "About 21 days to pilot"], ["Pilot batch", "500 kg"], ["Minimum", "5 tonnes for custom compounds"], ["Confidentiality", "NDA on request"]],
    faq: [["Can you develop a custom grade?", "Yes, with trial samples within about three weeks."], ["Who owns the formulation?", "We agree that with you in writing before development."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Orders": [["What's the minimum order?", "One tonne for standard grades, and five tonnes for custom compounds and colour masterbatches."], ["Do you send samples?", "Yes, 5 kg samples free for qualified moulders."]],
  "Technical": [["Can you develop a custom grade?", "Yes. Share the target properties and processing method, and our lab sends trial samples within about three weeks."], ["Do you provide food-contact grades?", "Selected PP grades are suitable for food contact, with a declaration of conformity on request."]],
  "Documents": [["How fast can I get a datasheet?", "TDS and MSDS by email within one working day."]],
};
