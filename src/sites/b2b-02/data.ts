import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Bharat Steel Traders: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-02");
export const to = sitePaths("b2b-02");

export const info: SiteInfo = {
  business: "Bharat Steel Traders",
  legalName: "Bharat Steel Traders",
  industry: "b2b-industrial",
  address: "Plot D-112, Steel Market, Kalamboli, Navi Mumbai 410218",
  city: "Navi Mumbai",
  phone: "+91 22 2757 1100",
  email: "sales@bharatsteel.in",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Yard loading", "8 am – 8 pm"], ["Rate updates", "Every morning by 10:30"]],
  updated: "1 December 2026",
  deposit: "Payment before dispatch for new buyers. Credit terms for registered contractors after approval.",
};

export const links = [
  { label: "Products", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "plates-coils",
    name: "Plates & coils",
    tag: "1.6 – 100 mm",
    photo: p.s.materials,
    line: "HR, CR and chequered plates and coils, cut to size.",
    lead: "We stock hot-rolled and cold-rolled coils and plates from 1.6 to 100 mm, including chequered plate, in IS 2062 grades. Plates can be plasma cut or sheared to your sizes in our yard.",
    facts: [["Thickness", "1.6 – 100 mm"], ["Grades", "IS 2062 E250 / E350"], ["Cutting", "CNC plasma and shearing"], ["Certificates", "Mill test certificate per lot"]],
    faq: [["Can you cut plates to a drawing?", "Yes, send a DXF or dimensioned sketch."], ["Do you sell part coils?", "Yes, by weight."]],
  },
  {
    slug: "pipes-tubes",
    name: "Pipes & tubes",
    tag: "½ in – 24 in",
    photo: p.gallery[4],
    line: "ERW, seamless and GI pipes and hollow sections.",
    lead: "ERW, seamless and galvanised pipes from ½ to 24 inches, plus square and rectangular hollow sections, for plumbing, structures and fabrication.",
    facts: [["Sizes", "½ in – 24 in"], ["Types", "ERW, seamless, GI"], ["Standard", "IS 1239 and others"], ["Lengths", "6 m standard; cut on request"]],
    faq: [["Do you stock heavy-class pipe?", "Yes, light, medium and heavy classes."], ["Can you cut pipe to length?", "Yes."]],
  },
  {
    slug: "structurals",
    name: "Structurals",
    tag: "IS 2062",
    photo: p.cta,
    line: "Beams, channels, angles and flats.",
    lead: "Beams, channels, angles and flats in IS 2062 for buildings, sheds and fabrication. Trailers carry 12 m lengths, and we unload by crane at site.",
    facts: [["Products", "Beams, channels, angles, flats"], ["Grade", "IS 2062"], ["Lengths", "Up to 12 m"], ["Unloading", "Crane at site"]],
    faq: [["Do you drill structurals?", "Yes, drilling is available."], ["What about 12 m lengths?", "Our trailers carry them."]],
  },
  {
    slug: "tmt-bars",
    name: "TMT bars",
    tag: "Fe-550D",
    photo: p.gallery[0],
    line: "TMT bars from 8 to 32 mm, cut and bent on request.",
    lead: "Fe-550D TMT bars from 8 to 32 mm for residential and commercial construction, sold by the tonne, with cutting and bending to your bar schedule.",
    facts: [["Grade", "Fe-550D"], ["Sizes", "8–32 mm"], ["Processing", "Cut and bent to schedule"], ["Delivery", "Same day in the city"]],
    faq: [["Can you bend to a bar bending schedule?", "Yes, send the schedule with your enquiry."], ["Is the weight actual or theoretical?", "We bill on weighbridge weight."]],
  },
  {
    slug: "processing",
    name: "Processing",
    tag: "In our yard",
    photo: p.s.factory,
    line: "Plasma cutting, shearing, slitting and drilling.",
    lead: "Our yard has CNC plasma cutting, shearing, slitting and drilling, so steel arrives at your site ready to use and you're never billed for wastage.",
    facts: [["Cutting", "CNC plasma and shearing"], ["Other", "Slitting, drilling, bending"], ["Wastage", "Not billed"], ["Lead time", "Usually same or next day"]],
    faq: [["Do you process steel bought elsewhere?", "No, processing is for steel bought from us."], ["What files do you need for plasma cutting?", "DXF or a dimensioned drawing."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Rates": [["Why don't you show prices?", "Steel rates change daily with the market. We WhatsApp a firm rate within 2 working hours."], ["Are rates ex-yard?", "Yes, ex-yard Kalamboli, excluding GST. Delivery is quoted separately."]],
  "Delivery": [["How fast can you deliver?", "Same day within the city for orders confirmed before 12 noon, 24–48 hours within the state and 3–6 days pan-India through insured transport partners."]],
  "Quality": [["Do you give mill test certificates?", "Yes, with every lot."]],
};
