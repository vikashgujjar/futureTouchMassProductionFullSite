import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Kinetic Automation: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-08");
export const to = sitePaths("b2b-08");

export const info: SiteInfo = {
  business: "Kinetic Automation",
  legalName: "Kinetic Automation Systems Pvt. Ltd.",
  industry: "b2b-industrial",
  address: "Chakan Industrial Area, Pune 410501",
  city: "Pune",
  phone: "+91 20 6790 1122",
  email: "solutions@kineticauto.in",
  hours: [["Office", "Mon – Sat, 9 am – 6:30 pm"], ["Service support", "24 × 7 for contracted plants"], ["Audit visits", "Scheduled within 2 weeks"]],
  updated: "1 December 2026",
  deposit: "Projects are billed in stages: design, build, factory acceptance and commissioning, as set out in your contract.",
};

export const links = [
  { label: "Solutions", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "robotic-cells",
    name: "Robotic cells",
    tag: "Turnkey",
    photo: p.gallery[0],
    line: "Welding, palletising, machine tending and pick-and-place.",
    lead: "We build turnkey robotic cells for welding, palletising, machine tending and pick-and-place, using the robot brand your plant already maintains. Each cell is built and tested in our workshop before installation.",
    facts: [["Applications", "Welding, palletising, tending, pick-and-place"], ["Robots", "All major brands"], ["Testing", "Factory acceptance in our workshop"], ["Training", "Operators and maintenance"]],
    faq: [["Do you supply the robot?", "Yes, as part of the cell, or we integrate one you've bought."], ["Can cells be moved later?", "Yes, we design for redeployment where possible."]],
  },
  {
    slug: "plc-scada",
    name: "PLC & SCADA",
    tag: "Any major vendor",
    photo: p.s.factory,
    line: "Controls, HMI design and plant-wide SCADA.",
    lead: "We program PLCs, design operator screens and build plant-wide SCADA systems on the control platforms you already use, and we upgrade older control systems without long shutdowns.",
    facts: [["Platforms", "All major PLC vendors"], ["Includes", "PLC, HMI, SCADA"], ["Upgrades", "Phased, minimal downtime"], ["Documents", "Full code and drawings handed over"]],
    faq: [["Do we get the source code?", "Yes, with full documentation."], ["Can you work during our shutdown?", "Yes, we plan cutovers around your schedule."]],
  },
  {
    slug: "machine-vision",
    name: "Machine vision",
    tag: "At line speed",
    photo: p.gallery[5],
    line: "Automatic defect detection and rejection.",
    lead: "Cameras and trained models inspect every part or pack at line speed, reject defects automatically and log images so your quality team can see what was rejected and why.",
    facts: [["Checks", "Presence, print, dimensions, surface"], ["Speed", "At line speed"], ["Rejection", "Automatic"], ["Records", "Images logged for review"]],
    faq: [["How many sample defects do you need?", "It depends on the defect; we'll advise during the audit."], ["Can it work on a moving conveyor?", "Yes."]],
  },
  {
    slug: "intralogistics",
    name: "Intralogistics",
    tag: "Conveyors & mobile robots",
    photo: p.gallery[2],
    line: "Conveyors, mobile robots and sortation linked to your WMS.",
    lead: "We design conveyors, sortation and fleets of autonomous mobile robots that move material between lines and the warehouse, integrated with your warehouse management system.",
    facts: [["Includes", "Conveyors, mobile robots, sortation"], ["Integration", "With your WMS"], ["Safety", "Designed to the relevant safety standards"], ["Support", "24 × 7 for contracted plants"]],
    faq: [["Do mobile robots need floor markings?", "Most navigate without them."], ["Can you start with one robot?", "Yes, many plants start small."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Getting started": [["Will it work with our old machines?", "Usually, yes. Retrofit sensors and gateways connect to machines from the 1990s onwards without replacing controllers."], ["How long until we see results?", "A pilot line goes live in 6 to 8 weeks, and most plants see improvements within the first quarter."]],
  "Data": [["Is our data secure?", "Data stays on your premises by default, with role-based access and encrypted cloud sync only if you choose."]],
  "Audit": [["What does the free audit include?", "Two engineers spend a day on your floor and report the three best automation opportunities, with payback estimates."]],
};
