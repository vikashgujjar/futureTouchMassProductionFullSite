import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* OfficePro Facility Services: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-08");
export const to = sitePaths("home-service-08");

export const info: SiteInfo = {
  business: "OfficePro Facility Services",
  legalName: "OfficePro Facility Services Pvt. Ltd.",
  industry: "home-services",
  address: "Corporate office, Powai, Mumbai 400076",
  city: "Mumbai",
  phone: "+91 22 4050 2200",
  email: "business@officepro.in",
  hours: [["Corporate office", "Mon – Fri, 9:30 am – 6:30 pm"], ["Site helpdesk", "24 hours for contracted sites"], ["Proposals", "Within 7 days of the site audit"]],
  updated: "1 December 2026",
  deposit: "Contracts are invoiced monthly, as agreed in your service level agreement.",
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
    slug: "housekeeping",
    name: "Housekeeping",
    tag: "Staffed or shift-based",
    photo: p.gallery[1],
    line: "Daily cleaning, pantry, washroom hygiene and waste management.",
    lead: "Our housekeeping teams cover daily cleaning, pantry management, washroom hygiene and waste segregation, to a written SOP for each zone. Supervisors check work against QR-code checklists, and results show up on your dashboard.",
    facts: [["Shifts", "Day, night or 24×7"], ["Checks", "QR-code checklists"], ["Chemicals", "Biodegradable by default"], ["Reviews", "Monthly"]],
    faq: [["Do you provide equipment?", "Yes, machines, consumables and chemicals, as agreed in the contract."], ["Can we interview supervisors?", "Yes, before deployment."]],
  },
  {
    slug: "technical-maintenance",
    name: "Technical maintenance",
    tag: "Planned & breakdown",
    photo: p.s.hvac,
    line: "MEP maintenance, HVAC, DG sets, lifts and fire systems.",
    lead: "Our technicians run planned maintenance and handle breakdowns for electrical, plumbing, HVAC, DG sets and fire systems, and coordinate lift and specialist vendors. Every job is logged with a work order.",
    facts: [["Covers", "MEP, HVAC, DG, fire systems"], ["Model", "Resident or visiting technicians"], ["Records", "Work orders for every job"], ["Vendors", "Coordinated by us"]],
    faq: [["Do you replace our existing AMC vendors?", "Only if you want us to; we can coordinate them instead."], ["Are technicians certified?", "Electricians hold the licences their work requires."]],
  },
  {
    slug: "pest-sanitisation",
    name: "Pest control & sanitisation",
    tag: "Monthly programmes",
    photo: p.gallery[5],
    line: "Licensed pest control and deep disinfection with service records.",
    lead: "We run monthly pest control programmes for offices, kitchens and warehouses and carry out deep disinfection when needed, with service records ready for audits.",
    facts: [["Visits", "Monthly or as agreed"], ["Records", "Service reports for audits"], ["Timing", "Outside working hours"], ["Chemicals", "Approved, low-odour"]],
    faq: [["Can treatments be done at night?", "Yes, most are."], ["Do you treat kitchens and cafeterias?", "Yes."]],
  },
  {
    slug: "energy-management",
    name: "Energy management",
    tag: "Monthly dashboards",
    photo: p.gallery[4],
    line: "Chiller and HVAC tuning with monthly energy reports.",
    lead: "We track electricity and diesel use, tune chillers and HVAC schedules, and report monthly on where energy goes and what has changed, so you can see the effect of each change.",
    facts: [["Reports", "Monthly"], ["Focus", "Chillers, HVAC, lighting schedules"], ["Baseline", "From your last 12 months' bills"], ["Reviews", "Quarterly"]],
    faq: [["Do we need new meters?", "Not always; we start with your bills and existing meters."], ["Is this available on its own?", "Yes, or as part of technical maintenance."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Getting started": [["How quickly can you mobilise a new site?", "Typically in 10 to 14 days, including staff deployment, equipment and SOP sign-off."], ["Is the site audit free?", "Yes, with a proposal within 7 days."]],
  "Staff": [["Are staff on your payroll?", "Yes. All staff are employed directly, with PF, ESIC and minimum-wage compliance, and monthly challans shared."]],
  "Quality": [["How is quality tracked?", "QR-code checklists at every washroom and zone, with a live dashboard and monthly reviews."]],
};
