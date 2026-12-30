import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Apex Precision Engineering: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-01");
export const to = sitePaths("b2b-01");

export const info: SiteInfo = {
  business: "Apex Precision Engineering",
  legalName: "Apex Precision Engineering Pvt. Ltd.",
  industry: "b2b-industrial",
  address: "Plot 14, MIDC Chakan Phase II, Pune 410501",
  city: "Pune",
  phone: "+91 20 6712 4400",
  email: "rfq@apexprecision.in",
  hours: [["Office", "Mon – Sat, 9 am – 6 pm"], ["Plant", "3 shifts, 24 × 6"], ["RFQ replies", "Within 48 hours"]],
  updated: "1 December 2026",
  deposit: "New customers pay a 30% advance on the first order. Repeat customers are offered credit terms after approval.",
};

export const links = [
  { label: "Capabilities", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "5-axis-milling",
    name: "5-axis milling",
    tag: "±0.005 mm",
    photo: p.gallery[2],
    line: "Complex prismatic parts in one setup: impellers, manifolds and housings.",
    lead: "5-axis machining lets us cut complex parts in a single setup, which improves accuracy and shortens lead times. We machine impellers, manifolds, housings and brackets in aluminium, stainless, titanium and Inconel.",
    facts: [["Envelope", "650 × 650 × 560 mm"], ["Tolerance", "±0.005 mm"], ["Materials", "Al, SS, Ti, Inconel"], ["Runs", "1 to 50,000 parts"]],
    faq: [["Do you machine prototypes?", "Yes, from a single part."], ["Which file formats do you accept?", "STEP, IGES and PDF drawings."]],
  },
  {
    slug: "mill-turn-swiss",
    name: "Mill-turn & Swiss turning",
    tag: "Ø1–300 mm",
    photo: p.hero,
    line: "Shafts, pins and implant parts from Ø1 to Ø300 mm bar.",
    lead: "Mill-turn centres finish turned and milled features in one cycle, and our Swiss-type lathe holds tight tolerances on small, slender parts such as pins and medical components.",
    facts: [["Range", "Ø1–300 mm"], ["Swiss lathe", "Up to Ø32 bar"], ["Tolerance", "±0.005 mm"], ["Typical parts", "Shafts, pins, fittings"]],
    faq: [["Can you machine implant-grade materials?", "Yes, implant-grade stainless and PEEK."], ["What volumes suit Swiss turning?", "Medium to high volumes of small parts."]],
  },
  {
    slug: "laser-sheet-metal",
    name: "Laser & sheet metal",
    tag: "Up to 12 mm MS",
    photo: p.gallery[0],
    line: "Fibre laser cutting and CNC bending.",
    lead: "Our fibre laser cuts sheet up to 3,000 × 1,500 mm, and CNC press brakes bend brackets, enclosures and panels to drawing.",
    facts: [["Bed", "3,000 × 1,500 mm"], ["Thickness", "Up to 12 mm mild steel"], ["Tolerance", "±0.05 mm"], ["Bending", "CNC press brake"]],
    faq: [["Do you weld sheet assemblies?", "Light assemblies, yes; ask us for details."], ["Can you cut stainless and aluminium?", "Yes."]],
  },
  {
    slug: "finishing-assembly",
    name: "Finishing & assembly",
    tag: "Ready to fit",
    photo: p.gallery[4],
    line: "Anodising, passivation, laser marking and kitting.",
    lead: "We deliver parts ready to fit: anodised, passivated or plated through approved partners, laser-marked with part and lot numbers, and kitted or assembled to your bill of materials.",
    facts: [["Finishes", "Anodising, passivation, plating"], ["Marking", "Laser part and lot numbers"], ["Assembly", "Kitting and sub-assembly"], ["Documents", "CoC and material certificates"]],
    faq: [["Do you do the finishing in-house?", "Marking and assembly are in-house; plating and anodising are done by approved partners."], ["Can you pack to our spec?", "Yes."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Quotes": [["How fast will I get a quote?", "Within 48 hours, with design-for-manufacture feedback within 24 hours."], ["Are my drawings confidential?", "Yes, all files are covered by our standard NDA, and we'll sign yours on request."]],
  "Quality": [["What inspection do you provide?", "First-article reports, 100% CMM on critical features and material traceability."]],
  "Orders": [["What's your minimum order?", "There's no minimum; we machine single prototypes and runs of up to 50,000 parts."]],
};
