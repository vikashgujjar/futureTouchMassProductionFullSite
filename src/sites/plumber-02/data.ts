import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Volt & Wire Electricals: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-02");
export const to = sitePaths("plumber-02");

export const info: SiteInfo = {
  business: "Volt & Wire Electricals",
  legalName: "Volt & Wire Electricals Private Limited",
  industry: "plumbers-electricians",
  address: "No. 88, 2nd Cross, HSR Layout Sector 6, Bengaluru 560102",
  city: "Bengaluru",
  phone: "+91 80 4987 6543",
  email: "projects@voltandwire.in",
  hours: [["Monday – Saturday", "9 am – 7 pm"], ["Breakdown line", "24 hours for contract clients"]],
  updated: "1 December 2026",
  deposit: "Projects start with a 40% advance for materials, a further 40% at rough-in inspection and 20% on handover with the test report.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  code: string;
  name: string;
  from: string;
  photo: PhotoData;
  line: string;
  lead: string;
  spec: [string, string][];
  steps: [string, string][];
  deliver: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "distribution-boards", code: "E-101", name: "Distribution boards", from: "₹18,500", photo: p.s.panel,
    line: "DB upgrades, RCCB/RCBO protection and load balancing.",
    lead: "Most tripping, flickering and overheating in Bengaluru homes starts at an undersized or overloaded distribution board. We survey the load, redesign the board with proper earth-leakage protection, and balance the phases so nothing runs hot.",
    spec: [["Rating", "Up to 100 A"], ["Supply", "Single or three phase"], ["Protection", "RCCB 30 mA / RCBO per circuit"], ["Enclosure", "IP43 double-door, labelled"]],
    steps: [["Load survey", "Every circuit metered under load; existing board photographed and charted."], ["Single-line design", "A drawing of the new board, ratings and circuit list, approved by you."], ["Changeover", "Board swapped in one planned shutdown, usually under four hours."], ["Test & label", "Every circuit tested, RCD trip times recorded, circuit chart fixed inside the door."]],
    deliver: ["Single-line diagram (PDF)", "RCD trip-time test report", "Printed circuit chart in the board", "5-year workmanship warranty"],
    faq: [["How long will the power be off?", "Usually three to four hours, scheduled at a time that suits you."], ["Do I need three-phase?", "Only if your sanctioned load or large equipment needs it. We'll tell you after the load survey."]],
  },
  {
    slug: "rewiring", code: "E-102", name: "Complete rewiring", from: "₹1,450 / point", photo: p.s.wiring,
    line: "Concealed FRLS copper wiring for homes and offices.",
    lead: "Aluminium wiring, PVC that crumbles to the touch, no earth on half the sockets: older buildings need more than patching. We rewire room by room with flame-retardant low-smoke copper in conduit, so you can keep living in the house while we work.",
    spec: [["Cable", "FRLS-H copper, ISI marked"], ["Conduit", "Rigid PVC, concealed"], ["Earthing", "Separate earth to every point"], ["Switchgear", "Modular, your choice of range"]],
    steps: [["Survey & drawing", "Every point mapped; a layout drawing and fixed per-point price."], ["Chasing & conduit", "Dust-controlled chasing, conduit laid and inspected before plaster."], ["Pull & terminate", "Colour-coded cable pulled, terminated and labelled at both ends."], ["Insulation test", "Insulation resistance and continuity tested before handover."]],
    deliver: ["Point layout drawing", "Insulation resistance report", "Earth continuity readings", "5-year workmanship warranty"],
    faq: [["Can we stay in the house?", "Yes. We rewire one or two rooms at a time and restore power to finished rooms each evening."], ["Do you repair the plaster?", "We close the chases with plaster; painting is extra or done by your painter."]],
  },
  {
    slug: "lighting-design", code: "E-103", name: "Lighting design", from: "₹45,000", photo: p.s.lights,
    line: "Layered LED schemes, dimming and cove lighting.",
    lead: "Good lighting is three layers: ambient, task and accent. We draw a lighting plan with lux levels per room, specify fittings at the colour temperature and CRI you actually want, and wire them for dimming from day one.",
    spec: [["Colour temperature", "2700 – 6500 K"], ["Colour rendering", "CRI 90 and above"], ["Control", "Phase dimming or DALI ready"], ["Deliverable", "Lux plan and fitting schedule"]],
    steps: [["Brief", "How each room is used, at what time of day, and what you dislike now."], ["Lux plan", "A drawing with fitting positions, beam angles and target lux levels."], ["Specify", "A fitting schedule with options at three budgets."], ["Install & aim", "Fittings installed, aimed and scenes programmed at night."]],
    deliver: ["Lighting layout drawing", "Fitting schedule with three budget options", "Scene programming", "Night-time aiming visit"],
    faq: [["Can you work with my interior designer?", "Often. We take their reflected-ceiling plan and engineer the lighting into it."], ["Do I have to buy fittings from you?", "No. The schedule lists models; buy them anywhere or let us procure at cost plus 8%."]],
  },
  {
    slug: "energy-audits", code: "E-104", name: "Energy audits", from: "₹12,000", photo: p.gallery[2],
    line: "Thermal scanning and power-quality analysis.",
    lead: "A thermal camera shows loose terminals and overloaded cables long before they fail; a power-quality logger shows harmonics, low power factor and the loads quietly inflating your bill. You get a report ranked by risk and by payback.",
    spec: [["Imaging", "Thermal camera, every board"], ["Logging", "7-day power-quality logger"], ["Measures", "THD, power factor, phase imbalance"], ["Report", "Ranked by risk and payback"]],
    steps: [["Walk-through", "Boards, large loads and the meter room inspected and photographed."], ["Thermal scan", "Every board scanned under load; hot spots measured."], ["7-day logging", "A logger on the incomer records how your building really uses power."], ["Report", "Findings ranked: fix now, fix soon, save money."]],
    deliver: ["Thermal images with temperatures", "Power-quality charts", "Risk-ranked action list", "Savings estimate per action"],
    faq: [["Who is it for?", "Offices, restaurants, schools and large homes with bills over about ₹40,000 a month."], ["Will you sell me equipment?", "The report recommends; you choose who does the work."]],
  },
  {
    slug: "earthing-surge", code: "E-105", name: "Earthing & surge protection", from: "₹9,800", photo: p.gallery[3],
    line: "Chemical earthing pits and Type 2 surge protection.",
    lead: "A healthy earth is what makes every safety device in your board work. We test your existing earth, install maintenance-free chemical earth pits where readings are high, and fit surge protection to guard inverters and electronics from lightning-season spikes.",
    spec: [["Target", "Earth resistance under 1 Ω"], ["Pit", "Maintenance-free chemical electrode"], ["Surge", "Type 2 SPD at the main board"], ["Testing", "Fall-of-potential method"]],
    steps: [["Test", "Existing earth measured with a calibrated earth tester."], ["Design", "Pit count and location chosen for your soil and load."], ["Install", "Electrodes driven, backfilled and connected with copper strip."], ["Re-test", "Readings recorded and the inspection chamber labelled."]],
    deliver: ["Before-and-after earth readings", "Labelled inspection chambers", "Surge device fitted and tested", "Annual re-test reminder"],
    faq: [["How do I know my earth is bad?", "Shocks from appliances, tripping RCCBs or burnt electronics after storms are common signs. A test takes 30 minutes."], ["Do chemical pits need water?", "No, that's the point. They hold moisture and need no watering."]],
  },
];

export const team = [
  { n: "R. Venkatesh, B.E.", r: "Lead engineer", y: "Licensed contractor · 19 yrs" },
  { n: "S. Nayak", r: "Site supervisor", y: "Wireman licence · 15 yrs" },
  { n: "Arun Kumar", r: "Testing & commissioning", y: "Wireman licence · 8 yrs" },
];

export const projects = [
  ["VW-2611", "Tech park floor fit-out", "Outer Ring Road", "420 kW", "28 days"],
  ["VW-2604", "Villa automation & rewiring", "Sarjapur", "38 kW", "12 days"],
  ["VW-2598", "Restaurant kitchen three-phase", "Indiranagar", "75 kW", "6 days"],
  ["VW-2587", "School block rewiring", "Jayanagar", "110 kW", "21 days"],
  ["VW-2570", "Apartment common-area lighting", "Whitefield", "24 kW", "9 days"],
];

export const notes = [
  "All work to the National Electrical Code and the relevant Indian Standards for wiring and earthing.",
  "Every installation is insulation-tested and earth-tested; readings are handed over in writing.",
  "Only ISI-marked FRLS copper cable and branded switchgear are used.",
  "Licensed electrical contractor; every electrician holds a valid wireman licence.",
  "We help with paperwork for electrical inspection and load sanction where your project needs it.",
  "Five-year workmanship warranty on every installation.",
];

export const reviews = [
  { n: "Facilities head", a: "Tech park, ORR", q: "Their single-line drawings were better than our consultant's. Floor handed over two days early, with every test report bound." },
  { n: "Kavitha R.", a: "Sarjapur villa", q: "They rewired a lived-in house room by room. Power back every evening, dust sheets everywhere, and a drawing of every point." },
  { n: "Owner", a: "Restaurant, Indiranagar", q: "Three-phase kitchen done in six days, between services. Not one tripped breaker since." },
];

export const faq: Record<string, [string, string][]> = {
  Surveys: [
    ["Is the site survey free?", "For projects, yes. For single repairs or audits, the visit fee is adjusted against the work."],
    ["What do I get after the survey?", "A drawing and a written quotation within three working days."],
  ],
  Projects: [
    ["How do you price rewiring?", "Per point, by type (light, socket, power socket), with conduit and cable included. You see the count on the drawing."],
    ["Do you do commercial work?", "Yes: offices, restaurants, schools and retail fit-outs up to about 500 kW."],
    ["Who supervises the site?", "A licensed supervisor is on site every working day, and the lead engineer signs off each stage."],
  ],
  Warranty: [
    ["What does the warranty cover?", "Five years on workmanship: terminations, joints and installation faults. Switchgear and fittings carry the manufacturer's warranty."],
    ["Do you offer maintenance contracts?", "Yes, with quarterly thermal scans and a 24-hour breakdown line."],
  ],
};
