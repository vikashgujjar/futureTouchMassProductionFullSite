import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* PipeLine Masters: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-07");
export const to = sitePaths("plumber-07");

export const info: SiteInfo = {
  business: "PipeLine Masters",
  legalName: "PipeLine Masters Engineering Limited",
  industry: "plumbers-electricians",
  address: "14th Floor, Dr. E. Moses Road, Mahalaxmi, Mumbai 400011",
  city: "Mumbai",
  phone: "+91 22 6655 4400",
  email: "tenders@pipelinemasters.com",
  hours: [["Head office", "Mon – Sat, 9:30 am – 6:30 pm"], ["Project sites", "As per contract schedule"]],
  updated: "1 December 2026",
  deposit: "Contracts follow the payment terms in the agreed work order, typically a mobilisation advance against a bank guarantee and monthly running-account bills certified by the client's engineer.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  clause: string;
  name: string;
  layer: string;
  color: string;
  photo: PhotoData;
  line: string;
  lead: string;
  scope: string[];
  standards: [string, string][];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "plumbing-drainage", clause: "2.1", name: "Plumbing & drainage", layer: "Water & fire", color: "#46c8f0", photo: p.gallery[0],
    line: "Water supply, STP/WTP connections, storm water and sanitary systems.",
    lead: "From the municipal connection to the last WC on the 40th floor: domestic and flushing water, hot water, pressure boosting, sanitary and storm drainage, and the tie-ins to treatment plants. Risers are prefabricated off-site and pressure-tested before they reach the shaft.",
    scope: ["Domestic, flushing and hot-water systems", "Hydro-pneumatic pressure boosting", "Sanitary, soil and storm drainage", "STP / WTP interconnections", "Rainwater harvesting"],
    standards: [["Design basis", "National Building Code, Part 9"], ["Pipe testing", "1.5× working pressure, 2 hours"], ["Drainage testing", "Water and smoke tests per stack"], ["Documentation", "As-built drawings in native CAD/BIM"]],
    steps: [["Coordinate", "Clash-checked plumbing model against structure and other services."], ["Prefabricate", "Riser and pump-room spools built and tested off-site."], ["Install", "Floor-by-floor installation with daily QA logs."], ["Test & hand over", "Hydro, water and smoke tests witnessed; O&M manuals issued."]],
    faq: [["Do you design or only install?", "Both. We take design-build packages, or execute to a consultant's design with full shop drawings."], ["Can you work in an occupied building?", "Yes, with phased shutdowns planned around operations, which is common in hospital and hotel retrofits."]],
  },
  {
    slug: "electrical", clause: "2.2", name: "HT/LT electrical", layer: "Power & data", color: "#ffd23f", photo: p.gallery[3],
    line: "Substations, LT panels, bus ducts, DG synchronisation and cabling.",
    lead: "Complete power distribution from the HT incomer down to the final circuit: substations, transformers, LT panels, bus ducts, DG synchronisation and the cable network between them, with protection studies and witnessed testing at every stage.",
    scope: ["HT switchgear and transformers", "LT panels, MCCs and bus ducts", "DG sets and synchronisation", "Power, lighting and earthing", "Lightning protection"],
    standards: [["Protection study", "Load flow, short-circuit and coordination"], ["Cable testing", "IR and HV tests before energisation"], ["Panel inspection", "Factory acceptance test witnessed"], ["Earthing", "Measured and recorded per pit"]],
    steps: [["Engineer", "Load calculations and protection coordination studies."], ["Procure", "Panels inspected at factory before dispatch."], ["Install", "Cable routes, panels and bus ducts installed in sequence."], ["Commission", "Witnessed testing and energisation with the utility."]],
    faq: [["Do you handle the utility liaison?", "Yes, we prepare the documentation and coordinate inspections for the electrical connection."], ["What voltage levels do you work at?", "HT up to 33 kV and the complete LT system."]],
  },
  {
    slug: "fire-protection", clause: "2.3", name: "Fire protection", layer: "Water & fire", color: "#ff5a4e", photo: p.gallery[2],
    line: "Hydrants, sprinklers, pump rooms and fire NOC documentation.",
    lead: "Wet risers, hydrants, sprinklers, pump rooms and gas suppression for server rooms, designed and installed to code and handed over with the test records your fire NOC application needs.",
    scope: ["Fire pump rooms and jockey pumps", "Wet risers, hydrants and hose reels", "Automatic sprinkler systems", "Gas suppression for critical rooms", "Fire NOC documentation support"],
    standards: [["Design basis", "National Building Code, Part 4"], ["Hydro test", "Witnessed per zone"], ["Pump performance", "Flow and pressure test recorded"], ["Records", "Complete NOC documentation pack"]],
    steps: [["Design", "Hydraulic calculations and layout per building height and occupancy."], ["Install", "Risers, branches and heads installed and supported."], ["Test", "Hydro tests per zone; pump performance tests."], ["Document", "Test records compiled for the NOC application."]],
    faq: [["Do you obtain the fire NOC?", "The NOC is issued by the fire authority to the owner. We prepare and submit the technical documentation and attend inspections."], ["Can you upgrade an existing system?", "Yes. We survey, report gaps against current code and execute upgrades in phases."]],
  },
  {
    slug: "bms", clause: "2.4", name: "Building management", layer: "HVAC & BMS", color: "#8fb7d9", photo: p.s.wiring,
    line: "BMS integration, energy metering and lighting control.",
    lead: "One screen for the whole building: chillers, AHUs, pumps, DG, lifts and fire panels integrated into a building management system, with energy meters on every major load so facility teams can see and cut what they spend.",
    scope: ["BMS integration across MEP systems", "Energy metering and dashboards", "Lighting control", "Access and CCTV integration", "Operator training"],
    standards: [["Protocols", "BACnet, Modbus and open standards"], ["Points list", "Agreed and tested point by point"], ["Metering", "Every major load sub-metered"], ["Handover", "Graphics, trend logs and training"]],
    steps: [["Points list", "Every monitored and controlled point agreed with the client."], ["Integrate", "Controllers and gateways installed and programmed."], ["Test", "Point-to-point checks and sequence testing."], ["Train", "Operator training and trend logs set up."]],
    faq: [["Can you integrate equipment from different makers?", "Yes, through open protocols and gateways. We confirm compatibility during the points-list stage."], ["Do you provide the BMS software?", "We work with established BMS platforms and stay vendor-neutral where the client prefers."]],
  },
  {
    slug: "amc", clause: "2.5", name: "Testing, commissioning & AMC", layer: "Plant & solar", color: "#ff7a1a", photo: p.about,
    line: "Witnessed commissioning, defects liability and annual maintenance.",
    lead: "Handover is where most MEP contracts go quiet. Ours doesn't: every system is commissioned with the client's engineer present, a 12-month defects-liability team stays on call, and annual maintenance contracts keep plant rooms running for years after.",
    scope: ["Witnessed testing and commissioning", "Air and water balancing", "12-month defects-liability team", "Comprehensive and non-comprehensive AMC", "Rooftop solar O&M"],
    standards: [["Commissioning", "Witnessed, with signed records"], ["Response", "4-hour critical response under AMC"], ["Reporting", "Monthly plant reports"], ["Spares", "Critical spares held on site"]],
    steps: [["Pre-commission", "Checklists completed system by system."], ["Commission", "Witnessed start-up, balancing and performance tests."], ["Hand over", "As-builts, manuals and training delivered."], ["Maintain", "Planned maintenance, breakdown response and monthly reports."]],
    faq: [["Do you take AMCs for buildings you didn't build?", "Yes, after a condition survey of the installed systems."], ["What is the response time under AMC?", "Four hours for critical breakdowns in metro cities, as defined in the contract."]],
  },
];

export const stats: [string, string][] = [["340+", "Projects delivered"], ["30", "Years in operation"], ["1,150", "Skilled workforce"], ["14", "States served"]];

export const projects: [string, string, string, string, string][] = [
  ["300-bed hospital tower expansion", "Healthcare", "Mumbai", "₹48 Cr", "2025"],
  ["220-key business hotel, Gachibowli", "Hospitality", "Hyderabad", "₹22 Cr", "2024"],
  ["IT park office block, Outer Ring Road", "Commercial", "Bengaluru", "₹61 Cr", "2024"],
  ["Auto components plant, Chakan MIDC", "Industrial", "Pune", "₹35 Cr", "2023"],
  ["Residential towers, 2 × 42 floors", "Residential high-rise", "Thane", "₹54 Cr", "2023"],
];

export const safety: [string, string][] = [["6.2M", "Safe man-hours"], ["0.00", "LTIFR since 2019"], ["100%", "Workers insured"], ["48 hrs", "Induction per worker"]];

export const phases: [string, string, number, number][] = [
  ["Design & BIM", "Clash-checked MEP models coordinated with the architect and structure.", 0, 38],
  ["Prefabrication", "Pipe spools and risers built off-site under controlled conditions.", 20, 36],
  ["Installation", "Sequenced crews with daily progress and QA logs on site.", 36, 44],
  ["Testing & commissioning", "Hydro-tests, balancing and witnessed commissioning.", 62, 32],
  ["O&M handover", "As-built drawings, manuals and a 12-month defects-liability team.", 74, 26],
];

export const sectors: [string, string][] = [
  ["Healthcare", "Hospitals with medical gas interfaces, critical power and phased retrofits."],
  ["Hospitality", "Hotels where guest comfort and 24-hour operations set the programme."],
  ["Commercial & IT", "Office blocks and IT parks with high-density power and data."],
  ["Industrial", "Plants and warehouses with process utilities and heavy power."],
];

export const team = [
  { n: "Suresh Menon", r: "Managing Director", q: "B.E. (Mechanical)", y: "32 years" },
  { n: "Vikram Deshpande", r: "Director, Projects", q: "B.E. (Electrical)", y: "26 years" },
  { n: "Anil Joshi", r: "Head, Health & Safety", q: "Diploma, Industrial Safety", y: "21 years" },
];

export const offices: [string, string][] = [["Head office", "14th Floor, Dr. E. Moses Road, Mahalaxmi, Mumbai 400011"], ["Regional", "Pune · Bengaluru · Hyderabad · Delhi NCR"]];

export const faq: Record<string, [string, string][]> = {
  "Tendering": [
    ["What do you need for a budgetary proposal?", "Architectural drawings or a brief with built-up area, sector and target dates. We revert with a budgetary proposal in 5 working days."],
    ["Do you take design-build packages?", "Yes, as well as execution-only packages to a consultant's design."],
    ["What contract values do you handle?", "MEP packages from about ₹5 Cr to over ₹60 Cr, single-building or campus."],
  ],
  "Execution": [
    ["How do you report progress?", "Daily progress and QA logs, weekly reports and a monthly review with the client's project manager."],
    ["Do you prefabricate?", "Yes. Risers, pump-room manifolds and plant-room spools are built and tested off-site."],
  ],
  "Safety & quality": [
    ["What is your safety record?", "6.2 million safe man-hours and an LTIFR of 0.00 since 2019. Every worker gets a 48-hour induction and is insured."],
    ["How do you manage quality?", "Our quality, environment and safety procedures are documented, audited every year and shared with every tender."],
  ],
};
