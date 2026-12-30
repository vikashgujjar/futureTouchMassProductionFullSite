import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* PackRight Packaging: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-03");
export const to = sitePaths("b2b-03");

export const info: SiteInfo = {
  business: "PackRight Packaging",
  legalName: "PackRight Packaging",
  industry: "b2b-industrial",
  address: "Sanand GIDC, Ahmedabad 382110",
  city: "Ahmedabad",
  phone: "+91 79 4890 2200",
  email: "sales@packright.in",
  hours: [["Sales", "Mon – Sat, 9:30 am – 6:30 pm"], ["Plant", "24 hours, 6 days"], ["Sample kits", "Shipped within 24 hours"]],
  updated: "1 December 2026",
  deposit: "50% advance on first orders, balance before dispatch. Credit terms for regular buyers after approval.",
};

export const links = [
  { label: "Box styles", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "rsc-shipper",
    name: "RSC shipper cartons",
    tag: "From 500 pcs",
    photo: p.gallery[3],
    line: "The everyday regular slotted carton in 3, 5 or 7-ply.",
    lead: "The regular slotted carton (FEFCO 0201) is the workhorse of shipping. We make it in 3-ply for light goods, 5-ply for heavier products and 7-ply for machinery, plain or printed with your logo.",
    facts: [["Style", "FEFCO 0201"], ["Ply", "3, 5 or 7"], ["Minimum", "500 pcs plain"], ["Lead time", "5 days plain, 8 days printed"]],
    faq: [["Which ply do I need?", "3-ply for light e-commerce, 5-ply for heavier goods and export, 7-ply for machinery."], ["Can you print my logo?", "Yes, in up to 4 colours."]],
  },
  {
    slug: "mailer-box",
    name: "Mailer boxes",
    tag: "From 2,000 pcs",
    photo: p.gallery[0],
    line: "Self-locking mailers with a tear strip, printed inside and out.",
    lead: "Mailer boxes (FEFCO 0427) lock without tape, open with a tear strip and can be printed inside and out, which makes them popular with D2C brands. We usually make them in E flute for a fine print finish.",
    facts: [["Style", "FEFCO 0427"], ["Board", "E or B flute"], ["Print", "Full colour, inside and out"], ["Lead time", "12 days"]],
    faq: [["Can I get a short run?", "Digital full-colour printing suits short runs; ask us."], ["Do you send a proof?", "Yes, a dieline and proof before printing."]],
  },
  {
    slug: "retail-display",
    name: "Retail displays",
    tag: "Custom die-cut",
    photo: p.gallery[1],
    line: "Shelf-ready trays and counter displays in full colour.",
    lead: "Shelf-ready trays and counter displays let retailers put your product straight on the shelf. We design the die-cut, print in full colour and test that it holds its shape when loaded.",
    facts: [["Type", "Shelf-ready trays, counter displays"], ["Print", "Full colour"], ["Minimum", "3,000 pcs"], ["Lead time", "15 days"]],
    faq: [["Do you design the display?", "Yes, our designers create the structure and dieline."], ["Can it be shipped flat?", "Yes, most displays ship flat."]],
  },
  {
    slug: "export-cartons",
    name: "Export cartons",
    tag: "BC double wall",
    photo: p.gallery[4],
    line: "Double-wall cartons for containers and long sea freight.",
    lead: "Export cartons in BC double-wall board resist crushing in stacked containers and humidity on long sea voyages. We test box compression to make sure they stack six high.",
    facts: [["Board", "BC double wall"], ["Stacking", "Six high in containers"], ["Testing", "Box compression tested"], ["Lead time", "8–12 days"]],
    faq: [["Are cartons suitable for sea freight?", "Yes, BC double wall is designed for it."], ["Can you add moisture resistance?", "Yes, with a water-resistant coating on request."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Ordering": [["What's the minimum order?", "500 plain boxes; printed and custom boxes have higher minimums."], ["Can you print my logo?", "Yes: flexo printing in up to 4 colours, or digital full colour for short runs. We send a dieline and proof first."]],
  "Board": [["Which board should I choose?", "3-ply for light e-commerce, 5-ply for heavier goods and export, 7-ply for machinery. Send product weight and we'll recommend."]],
  "Sustainability": [["Is your board recyclable?", "Yes, all our corrugated board is fully recyclable and made with recycled kraft liners."]],
};
