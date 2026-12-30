import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* FreightLink Logistics: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-06");
export const to = sitePaths("b2b-06");

export const info: SiteInfo = {
  business: "FreightLink Logistics",
  legalName: "FreightLink Logistics Pvt. Ltd.",
  industry: "b2b-industrial",
  address: "Control tower, Bhiwandi, Thane 421302",
  city: "Bhiwandi",
  phone: "1800 309 4400",
  email: "ops@freightlink.in",
  hours: [["Rate desk", "Mon – Sat, 8 am – 9 pm"], ["Control tower", "24 × 7"], ["Spot rates", "Within 30 minutes in business hours"]],
  updated: "1 December 2026",
  deposit: "Spot loads are paid before loading for new shippers. Contract customers are invoiced monthly.",
};

export const links = [
  { label: "Services", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "full-truckload",
    name: "Full truckload (FTL)",
    tag: "19–40 ft trucks",
    photo: p.gallery[0],
    line: "Dedicated trucks with assured transit times.",
    lead: "A dedicated truck from your dock to your customer's, with no transhipment. Choose from 19 ft to 40 ft trucks and trailers, with assured transit times on our main lanes and live GPS tracking throughout.",
    facts: [["Trucks", "19 – 40 ft, open and closed"], ["Tracking", "Live GPS"], ["E-way bills", "Generated for you"], ["Insurance", "Available"]],
    faq: [["Can I book a return load?", "Yes, ask about backhaul rates on your lane."], ["Do you supply container trailers?", "Yes, for port movements."]],
  },
  {
    slug: "part-load",
    name: "Part load (LTL)",
    tag: "From 100 kg",
    photo: p.gallery[2],
    line: "Consolidated loads on our daily routes between hubs.",
    lead: "Ship from 100 kg without paying for a full truck. Part loads are consolidated on our daily routes between major hubs and delivered to the door, with tracking for every consignment.",
    facts: [["Minimum", "100 kg"], ["Routes", "Daily between major hubs"], ["Pickup", "From your door"], ["Tracking", "Per consignment"]],
    faq: [["How is part load priced?", "By weight or volume, whichever is higher."], ["Do you deliver to remote pin codes?", "We cover over 600 pin codes; ask about yours."]],
  },
  {
    slug: "container-port",
    name: "Container & port",
    tag: "JNPT, Mundra, Chennai",
    photo: p.gallery[5],
    line: "Import and export container movement and customs clearance.",
    lead: "We move import and export containers between JNPT, Mundra and Chennai ports and your factory or warehouse. Our licensed customs team handles clearance and documents.",
    facts: [["Ports", "JNPT, Mundra, Chennai"], ["Containers", "20 ft and 40 ft"], ["Customs", "Licensed clearance team"], ["Documents", "Handled for you"]],
    faq: [["Do you handle customs clearance?", "Yes, through our licensed customs team."], ["Can you store containers?", "Short-term, at our hub yards."]],
  },
  {
    slug: "warehousing",
    name: "Warehousing",
    tag: "WMS-integrated",
    photo: p.s.warehouse,
    line: "Storage, pick-pack and dispatch near your customers.",
    lead: "Store stock at our hubs and ship from closer to your customers. We receive, store, pick, pack and dispatch, with our warehouse management system connected to yours.",
    facts: [["Services", "Storage, pick-pack, dispatch"], ["Systems", "WMS integration"], ["Contracts", "Shared or dedicated space"], ["Reporting", "Live stock visibility"]],
    faq: [["Is there a minimum space?", "Shared space can start small; ask us."], ["Do you handle returns?", "Yes, including e-commerce returns."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Shipping": [["Do you handle part loads?", "Yes. LTL from 100 kg, consolidated on our daily routes between major hubs."], ["How fast will I get a rate?", "Within 30 minutes during business hours."]],
  "Insurance": [["Is cargo insured?", "Transit insurance is available on every shipment, with claims settled within 21 days."]],
  "Tracking": [["Can you integrate with our system?", "Yes. Our API and EDI feeds push status updates and e-PODs straight into your system."]],
};
