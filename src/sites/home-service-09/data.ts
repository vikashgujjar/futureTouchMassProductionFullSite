import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* PaintPerfect: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-09");
export const to = sitePaths("home-service-09");

export const info: SiteInfo = {
  business: "PaintPerfect",
  legalName: "PaintPerfect Painting Services",
  industry: "home-services",
  address: "MG Road, Ernakulam, Kochi 682016",
  city: "Kochi",
  phone: "+91 484 300 5566",
  email: "hello@paintperfect.in",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Colour consults", "By appointment"], ["Site work", "9 am – 6 pm"]],
  updated: "1 December 2026",
  deposit: "20% when you approve the quote, the rest on completion after the walk-through.",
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
    slug: "interior-painting",
    name: "Interior painting",
    tag: "₹22 / sq ft",
    photo: p.tall,
    line: "Putty touch-ups, primer and two coats of low-VOC emulsion.",
    lead: "We move and wrap furniture, cover floors, fill cracks, sand dust-free and apply primer and two coats of low-VOC emulsion. Most families stay at home during the work. A 2BHK repaint usually takes four to five days.",
    facts: [["Price", "₹22 / sq ft (eggshell)"], ["2BHK", "4–5 days"], ["Paint", "Low-VOC emulsion"], ["Warranty", "1 year"]],
    faq: [["Is the paint low-odour?", "Yes. We use low-VOC emulsions, so most families stay home during the work."], ["Do you move furniture?", "Yes, and we put it back."]],
  },
  {
    slug: "exterior-waterproofing",
    name: "Exterior & waterproofing",
    tag: "₹34 / sq ft",
    photo: p.cta,
    line: "Elastomeric coatings chosen for Kerala's monsoon.",
    lead: "Exterior walls take the full force of the monsoon. We repair cracks, treat damp and algae, apply a waterproof primer and finish with an elastomeric coating that stretches with the wall. Best done between November and April.",
    facts: [["Price", "₹34 / sq ft"], ["Best time", "November to April"], ["Coating", "Elastomeric"], ["Warranty", "5 years"]],
    faq: [["Can you paint in the rain?", "No, exterior work needs a dry spell; we schedule around the weather."], ["Do you treat algae?", "Yes, before priming."]],
  },
  {
    slug: "textures-accent-walls",
    name: "Textures & accent walls",
    tag: "₹90 / sq ft",
    photo: p.gallery[2],
    line: "Lime plaster, Venetian and stencilled feature walls.",
    lead: "One feature wall can change a room. Our texture specialists hand-trowel lime plaster and Venetian finishes and paint stencilled patterns, after showing you a sample board.",
    facts: [["Price", "₹90 / sq ft"], ["Finishes", "Lime plaster, Venetian, stencils"], ["Sample", "Board before we start"], ["Time", "1–2 days per wall"]],
    faq: [["Can textures be painted over later?", "Most can, after light sanding."], ["Are they washable?", "Venetian finishes wipe clean; lime plaster should be dusted."]],
  },
  {
    slug: "wood-metal-finishes",
    name: "Wood & metal finishes",
    tag: "₹45 / sq ft",
    photo: p.gallery[4],
    line: "PU polish for doors and furniture, enamel for grilles and gates.",
    lead: "We sand and PU-polish doors, windows and furniture, and scrape, prime and enamel-paint grilles, gates and railings to keep rust away.",
    facts: [["Price", "₹45 / sq ft"], ["Wood", "PU polish, matte or gloss"], ["Metal", "Rust primer and enamel"], ["Warranty", "1 year"]],
    faq: [["Can you polish doors without removing them?", "Usually yes."], ["How long before I can touch the enamel?", "Dry to the touch in a few hours; fully hard in a day."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Planning": [["How long does a 2BHK repaint take?", "Four to five days, including masking, putty, primer and two coats."], ["Can I see colours on my wall first?", "Yes, we paint free sample patches of up to three shades before you decide."]],
  "During the work": [["Is the paint low-odour?", "Yes. We use low-VOC emulsions, so most families stay home during the work."]],
  "Warranty": [["What warranty do you give?", "One year on interiors and five years on exterior waterproofing."]],
};
