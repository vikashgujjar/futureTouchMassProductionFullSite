import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Shree Textile Mills: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-05");
export const to = sitePaths("b2b-05");

export const info: SiteInfo = {
  business: "Shree Textile Mills",
  legalName: "Shree Textile Mills",
  industry: "b2b-industrial",
  address: "Industrial Estate, Ichalkaranji, Maharashtra 416115",
  city: "Ichalkaranji",
  phone: "+91 22 2201 8890",
  email: "export@shreetextilemills.com",
  hours: [["Export desk", "Mon – Sat, 10 am – 6:30 pm IST"], ["Mill", "3 shifts"], ["Swatch cards", "Sent within 2 working days"]],
  updated: "1 December 2026",
  deposit: "Export orders by letter of credit or advance payment; domestic terms are agreed per buyer.",
};

export const links = [
  { label: "Fabrics", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "cotton-shirtings",
    name: "Cotton shirtings",
    tag: "From 3,000 m",
    photo: p.gallery[1],
    line: "40s to 120s poplin, oxford, dobby and twill.",
    lead: "Our shirtings range from everyday 40s poplin to fine 120s two-ply, in oxford, dobby and twill constructions, dyed in over 1,200 shades and finished soft, wrinkle-resistant or easy-iron.",
    facts: [["Counts", "40s – 120s"], ["Constructions", "Poplin, oxford, dobby, twill"], ["Shades", "1,200+"], ["Minimum", "3,000 m per design"]],
    faq: [["Can you develop a custom shade?", "Yes, lab dips within a week."], ["What finishes are available?", "Soft, wrinkle-resistant, easy-iron and peached."]],
  },
  {
    slug: "dyed-yarns",
    name: "Dyed yarns",
    tag: "From 500 kg",
    photo: p.gallery[4],
    line: "Combed cotton 20s to 80s, dyed to shade.",
    lead: "Combed cotton yarns from 20s to 80s count, package-dyed to your shade with reactive or vat dyes, for weavers and knitters.",
    facts: [["Counts", "20s – 80s"], ["Fibre", "Combed cotton"], ["Dyes", "Reactive and vat"], ["Minimum", "500 kg per shade"]],
    faq: [["Do you supply grey yarn?", "Yes, on request."], ["Can you match a shade card?", "Yes."]],
  },
  {
    slug: "home-textiles",
    name: "Home textiles",
    tag: "From 2,000 m",
    photo: p.gallery[0],
    line: "Sateen and percale sheeting, upholstery and drapery.",
    lead: "Wide-width sateen and percale sheeting for bedding exporters, plus upholstery and drapery fabrics, woven on our air-jet looms and finished in-house.",
    facts: [["Sheeting", "Sateen and percale"], ["Widths", "Wide-width available"], ["Also", "Upholstery and drapery"], ["Minimum", "2,000 m"]],
    faq: [["Which thread counts do you weave?", "Ask our export desk for the current range."], ["Do you make finished bedding?", "No, we supply fabric to bedding makers."]],
  },
  {
    slug: "greige-fabric",
    name: "Greige fabric",
    tag: "From 10,000 m",
    photo: p.gallery[3],
    line: "Loom-state fabric for processors.",
    lead: "Loom-state greige fabric for processors and converters, woven to your construction on our air-jet looms and inspected roll by roll.",
    facts: [["State", "Loom-state"], ["Looms", "380 air-jet"], ["Inspection", "4-point, every roll"], ["Minimum", "10,000 m"]],
    faq: [["Can you weave to our construction?", "Yes, send the specification."], ["How is greige packed?", "In rolls or bales, as you prefer."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Trade": [["Who do you supply?", "Buying houses, garment exporters, shirting brands, home-textile exporters and uniform makers."], ["What are your export terms?", "FOB Nhava Sheva or CIF, by letter of credit or advance payment."]],
  "Samples": [["How do I get swatches?", "Send a trade enquiry; swatch cards and a price list follow within two working days."]],
  "Quality": [["How is fabric inspected?", "Every roll passes a four-point inspection before packing."]],
};
