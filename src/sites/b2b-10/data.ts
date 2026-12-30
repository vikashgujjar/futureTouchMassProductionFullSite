import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Ironworks Fabrication: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-10");
export const to = sitePaths("b2b-10");

export const info: SiteInfo = {
  business: "Ironworks Fabrication",
  legalName: "Ironworks Fabrication Pvt. Ltd.",
  industry: "b2b-industrial",
  address: "Talegaon MIDC, Pune 410507",
  city: "Pune",
  phone: "+91 2114 233 800",
  email: "estimating@ironworks.in",
  hours: [["Office", "Mon – Sat, 9 am – 6 pm"], ["Shop floor", "2 shifts"], ["Estimates", "Tonnage in 3 days, firm price in 7"]],
  updated: "1 December 2026",
  deposit: "Projects are billed against milestones: drawings, fabrication, dispatch and erection, as set out in your contract.",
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
    slug: "peb-buildings",
    name: "Pre-engineered buildings",
    tag: "Design to erection",
    photo: p.gallery[4],
    line: "Steel frames for factories, warehouses and offices.",
    lead: "We fabricate and erect pre-engineered steel buildings for factories, warehouses and commercial buildings, from primary frames and purlins to mezzanines, with sheeting by our partners.",
    facts: [["Use", "Factories, warehouses, offices"], ["Includes", "Frames, purlins, bracing, mezzanines"], ["Finish", "Painted or galvanised"], ["Erection", "Own crews and cranes"]],
    faq: [["Do you design the building?", "We detail from your structural design, or work with your consultant."], ["Can you add a mezzanine later?", "Yes, if the frame was designed for it."]],
  },
  {
    slug: "heavy-structurals",
    name: "Heavy structurals & crane girders",
    tag: "Up to 40 t pieces",
    photo: p.gallery[0],
    line: "Built-up columns, girders and crane runways.",
    lead: "Built-up columns, plate girders and crane runway girders for heavy industrial plants, welded by submerged arc in our shop and erected with our own cranes, often during plant shutdowns.",
    facts: [["Pieces", "Up to 40 t in the shop"], ["Welding", "Submerged arc and MIG"], ["Plate", "6–100 mm"], ["Erection", "Cranes up to 250 t"]],
    faq: [["Can you erect during a shutdown?", "Yes, we plan erection around your shutdown window."], ["Do you test welds?", "Yes, with NDT as specified in your contract."]],
  },
  {
    slug: "towers-pipe-racks",
    name: "Towers & pipe racks",
    tag: "Galvanised",
    photo: p.gallery[1],
    line: "Lattice towers, pipe racks and support structures.",
    lead: "Galvanised lattice towers, pipe racks and equipment supports, fabricated in series and dispatched in erection sequence so they can be bolted up quickly on site.",
    facts: [["Products", "Lattice towers, pipe racks, supports"], ["Finish", "Hot-dip galvanised"], ["Dispatch", "In erection sequence"], ["Bolting", "Shop-drilled, ready to bolt"]],
    faq: [["Can you produce towers in series?", "Yes, repeat designs are our strength."], ["Do you test-assemble?", "Yes, a trial assembly on request."]],
  },
  {
    slug: "galvanising",
    name: "Galvanising",
    tag: "13 m kettle",
    photo: p.cta,
    line: "Hot-dip galvanising for long-life corrosion protection.",
    lead: "Our own hot-dip galvanising kettle, 13 m long, protects structural steel for decades without repainting. We galvanise our fabrications and take job-work from other fabricators.",
    facts: [["Kettle", "13 m × 1.8 m × 2.6 m"], ["Process", "Hot-dip"], ["Job-work", "Accepted"], ["Alternative", "Shot blasting and 3-coat paint"]],
    faq: [["Do you galvanise other fabricators' work?", "Yes, as job-work."], ["What's the longest piece you can dip?", "Up to 13 m in one dip."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Quotes": [["How quickly can you quote?", "A tonnage estimate within 3 days of receiving drawings, and a firm price with a schedule within 7."], ["What do you need to quote?", "Structural drawings, the site location and the required finish."]],
  "Erection": [["Do you erect as well as fabricate?", "Yes, with our own crews and cranes up to 250 t."]],
  "Safety": [["How do you manage safety on site?", "Daily toolbox talks, harnesses for all work at height and a lifting plan for every crane lift."]],
};
