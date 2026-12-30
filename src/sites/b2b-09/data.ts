import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Metro Wholesale Supplies: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-09");
export const to = sitePaths("b2b-09");

export const info: SiteInfo = {
  business: "Metro Wholesale Supplies",
  legalName: "Metro Wholesale Supplies",
  industry: "b2b-industrial",
  address: "Okhla Industrial Area Phase II, New Delhi 110020",
  city: "New Delhi",
  phone: "+91 11 4120 5500",
  email: "orders@metrowholesale.in",
  hours: [["Orders & support", "Mon – Sat, 9 am – 7 pm"], ["Same-evening dispatch", "Orders before 4 pm"], ["Warehouse pickup", "Mon – Sat, 10 am – 6 pm"]],
  updated: "1 December 2026",
  deposit: "Pay online or on delivery. Verified accounts can use 30-day credit after three months of regular orders.",
};

export const links = [
  { label: "Catalogue", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "safety-ppe",
    name: "Safety & PPE",
    tag: "640 products",
    photo: p.gallery[5],
    line: "Helmets, gloves, vests, shoes, eyewear and first aid.",
    lead: "Personal protective equipment for factories, sites and warehouses: helmets, gloves, hi-vis vests, safety shoes, eyewear, ear protection and first-aid kits, with tier prices from 50 units.",
    facts: [["Products", "About 640"], ["Helmet", "From ₹189 at 200+"], ["Nitrile gloves", "From ₹349 a box at 200+"], ["Delivery", "Next day in Delhi NCR"]],
    faq: [["Are helmets ISI-marked?", "Yes, our helmets carry the ISI mark."], ["Can you supply in mixed sizes?", "Yes, sizes can be mixed within the tier quantity."]],
  },
  {
    slug: "packaging",
    name: "Packaging",
    tag: "520 products",
    photo: p.gallery[2],
    line: "Cartons, tape, stretch film and protective packaging.",
    lead: "Everything for the packing table: corrugated cartons, BOPP tape, stretch film, bubble wrap, void fill and strapping, at prices that drop at 50 and 200 units.",
    facts: [["Products", "About 520"], ["BOPP tape", "From ₹33 a roll at 200+"], ["Stretch film", "From ₹595 a roll at 200+"], ["5-ply carton", "From ₹46 at 200+"]],
    faq: [["Do you print cartons?", "We supply plain stock cartons; ask us about printed runs."], ["Can I mix carton sizes for the tier price?", "Tier prices apply per item."]],
  },
  {
    slug: "housekeeping",
    name: "Housekeeping",
    tag: "410 products",
    photo: p.s.warehouse,
    line: "Cleaning chemicals, bags, mops and washroom supplies.",
    lead: "Floor cleaners, disinfectants, garbage bags, mops, dispensers and washroom consumables for offices, factories and shops.",
    facts: [["Products", "About 410"], ["Floor cleaner 5 L", "From ₹430 at 200+"], ["Garbage bags", "From ₹132 a pack at 200+"], ["Billing", "One monthly invoice"]],
    faq: [["Do you supply dispensers?", "Yes, for soap, tissue and sanitiser."], ["Are chemicals delivered with safety sheets?", "Yes, on request."]],
  },
  {
    slug: "tools-welding",
    name: "Tools & welding",
    tag: "1,120 products",
    photo: p.gallery[0],
    line: "Hand tools, power-tool accessories, abrasives and welding consumables.",
    lead: "Hand tools, cutting and grinding discs, drill bits, fasteners and welding consumables for maintenance teams and workshops.",
    facts: [["Products", "About 1,120"], ["Cutting disc 4 in", "From ₹17 at 200+"], ["Allen key set", "From ₹249 at 200+"], ["Delivery", "Next day in Delhi NCR"]],
    faq: [["Do you sell power tools?", "We stock accessories and consumables; ask us about tools."], ["Can I get a tool list quoted?", "Yes, send it to our team."]],
  },
  {
    slug: "office-supplies",
    name: "Office supplies",
    tag: "Paper to pantry",
    photo: p.tall,
    line: "Paper, stationery, printer supplies and pantry items.",
    lead: "Copier paper, stationery, printer consumables and pantry supplies for offices, schools and clinics, delivered to every site on one monthly invoice.",
    facts: [["A4 paper", "From ₹245 a ream at 200+"], ["Pens, box of 50", "From ₹195 at 200+"], ["Billing", "Consolidated monthly"], ["Delivery", "Next day in Delhi NCR"]],
    faq: [["Can each department order separately?", "Yes, with cost centres on one invoice."], ["Do you deliver to multiple sites?", "Yes."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Accounts": [["Who can open a trade account?", "Any registered business with a GST number: offices, retailers, restaurants, schools and contractors."], ["Do you offer credit terms?", "Yes, 30-day credit after three months of regular orders, subject to a simple credit check."]],
  "Delivery": [["How fast is delivery?", "Next day across Delhi NCR for orders before 4 pm, and about 3 days pan-India. Free delivery above ₹15,000 in Delhi NCR."]],
  "Returns": [["Can I return items?", "Unopened stock can be returned within 14 days for a full credit note."]],
};
