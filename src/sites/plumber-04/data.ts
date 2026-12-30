import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Spark Electric: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-04");
export const to = sitePaths("plumber-04");

export const info: SiteInfo = {
  business: "Spark Electric",
  legalName: "Spark Electric Contracting LLP",
  industry: "plumbers-electricians",
  address: "Unit 7, Sona Udyog, Andheri East, Mumbai 400069",
  city: "Mumbai",
  phone: "+91 98200 45678",
  email: "jobs@sparkelectric.co.in",
  hours: [["Mon – Sat", "9 am – 8 pm"], ["Emergency line", "24 hours, every day"]],
  updated: "1 December 2026",
  deposit: "Repairs are paid on completion. Rewiring, panel and EV charger jobs need a 50% materials advance, with the balance due when you receive the test certificate.",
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
  time: string;
  photo: PhotoData;
  line: string;
  lead: string;
  hazards: string[];
  tests: [string, string, string][];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "rewiring", code: "SE-01", name: "Rewiring", from: "₹68,000", time: "6–10 days (2BHK)", photo: p.s.wiring,
    line: "Full-house concealed rewiring with FRLS copper and modular switchgear.",
    lead: "Mumbai's salt air and monsoon damp age wiring fast. If your switches spark, sockets run warm or the building is over 25 years old, it's time. We rewire flat by flat with FRLS copper in new conduit and certify every circuit before handover.",
    hazards: ["Warm or discoloured sockets", "Sparks when switching on", "Aluminium or cloth-insulated wiring", "No earth wire at sockets"],
    tests: [["Insulation resistance", "≥ 200 MΩ", "Every circuit"], ["Earth continuity", "≤ 0.5 Ω", "Every point"], ["Polarity", "Correct", "Every socket"]],
    steps: [["Survey", "Every point counted and marked; a fixed quote with materials listed."], ["Isolate & strip", "Supply locked off, old cable removed, conduit inspected or replaced."], ["Pull & fix", "FRLS copper pulled, terminated and labelled; switchgear fitted."], ["Test & certify", "Insulation, continuity and polarity tested; certificate handed over."]],
    faq: [["Can we stay in the flat?", "Yes. We work room by room and restore power to finished rooms each evening."], ["Do you need society permission?", "For chasing walls, usually yes. We give you a letter describing the work and timings for your society."]],
  },
  {
    slug: "panels", code: "SE-02", name: "Panels & DB upgrades", from: "₹16,500", time: "1 day", photo: p.gallery[3],
    line: "DB upgrades, MCB/RCBO protection, changeover and inverter integration.",
    lead: "An old fuse box or a board with no earth-leakage protection is the single biggest electrical risk in a home. We replace it with a properly sized board, RCBO protection per circuit and a clean changeover for your inverter.",
    hazards: ["Rewireable fuses still in use", "No RCCB / RCBO", "Breakers that feel hot", "Inverter wired in by a loose loop"],
    tests: [["RCD trip time", "≤ 30 ms", "Every RCBO"], ["Earth loop impedance", "Within limits", "Each circuit"], ["Terminal torque", "To spec", "Every terminal"]],
    steps: [["Load check", "Connected load measured; breaker sizes calculated."], ["Plan the board", "Circuit chart drawn; inverter changeover planned."], ["Swap", "Board replaced in one planned shutdown, under five hours."], ["Test & label", "RCD trip times recorded; printed circuit chart fixed inside."]],
    faq: [["How long is the power off?", "Usually four to five hours, scheduled when it suits you."], ["Can you connect my inverter safely?", "Yes, through a proper changeover so it can never back-feed the mains."]],
  },
  {
    slug: "lighting", code: "SE-03", name: "Lighting", from: "₹38,000", time: "3–5 days", photo: p.s.lights,
    line: "Profile lights, cove LEDs, track systems and façade lighting.",
    lead: "From a single chandelier to a full studio or retail scheme, we install lighting that's wired properly behind the drama: correct drivers, ventilated housings and dimming that doesn't flicker.",
    hazards: ["Flickering LEDs", "Drivers overheating in false ceilings", "Dimmers buzzing", "Lights tripping the circuit"],
    tests: [["Driver temperature", "Within rating", "Every driver"], ["Dimming range", "Flicker-free", "Each scene"], ["Circuit load", "≤ 80% of rating", "Each circuit"]],
    steps: [["Layout", "Positions marked with your designer or from our own plan."], ["First fix", "Cable, boxes and driver locations before the ceiling closes."], ["Second fix", "Fittings, drivers and dimmers installed."], ["Commission", "Every scene tested and aimed at night."]],
    faq: [["Can you install fittings I've bought?", "Yes. We'll check the drivers and dimmer compatibility first."], ["Do you do façade and shop-front lighting?", "Yes, with outdoor-rated fittings and a timer or astronomical clock."]],
  },
  {
    slug: "ev-chargers", code: "SE-04", name: "EV chargers", from: "₹14,500", time: "1 day", photo: p.gallery[1],
    line: "7.4 kW and 22 kW home & society chargers, with the load paperwork handled.",
    lead: "A home charger is a 32-amp load running for hours. It needs its own circuit, the right cable, earth-leakage protection and enough sanctioned load. We check all of it, help with the paperwork for extra load, and install it cleanly in your parking.",
    hazards: ["Charging from a regular socket", "Extension cords to parking", "Sanctioned load too low", "No earth-leakage protection"],
    tests: [["Type-B / DC leakage protection", "Fitted", "Each charger"], ["Earth resistance", "≤ 1 Ω", "Charger earth"], ["Voltage drop", "≤ 3%", "Full load"]],
    steps: [["Site check", "Distance to meter, sanctioned load and society rules checked."], ["Paperwork", "We help apply for extra load if needed."], ["Install", "Dedicated circuit, up to 15 m cable run included."], ["Test & demo", "Full-load test with your car and an app walkthrough."]],
    faq: [["Will my society allow it?", "Most do, with a separate meter or sub-meter. We'll prepare the drawing for the committee."], ["Which charger should I buy?", "Any reputable brand with the right rating. We're happy to install the one your car maker recommends."]],
  },
  {
    slug: "fault-finding", code: "SE-05", name: "Fault finding", from: "₹399", time: "Same day", photo: p.about,
    line: "Tripping, flicker or dead sockets: traced and fixed the same day.",
    lead: "A breaker that keeps tripping is telling you something. We don't just swap it: we test each circuit with an insulation tester, find the damp junction box or failing appliance, and fix the actual cause.",
    hazards: ["MCB or RCCB tripping repeatedly", "Lights dimming when AC starts", "Dead sockets", "Burning smell from a switch"],
    tests: [["Insulation resistance", "Each circuit", "To find leakage"], ["Load current", "Per circuit", "To find overload"], ["Thermal check", "Board & joints", "To find hot spots"]],
    steps: [["Ask", "When does it trip, what's running, what changed?"], ["Isolate", "Circuits tested one by one to find the culprit."], ["Fix", "Faulty joint, cable or device repaired or replaced."], ["Prove", "Circuit re-tested under load before we leave."]],
    faq: [["How much does it cost?", "₹399 for the visit and diagnosis, credited against the repair. Labour is ₹650 an hour after that."], ["What if the fault is in an appliance?", "We'll tell you which one, and you can have it serviced by its maker."]],
  },
];

export const rates: [string, string, string][] = [
  ["Visit & diagnosis", "₹399", "Credited against any job"],
  ["Hourly rate", "₹650", "Licensed electrician, tools incl."],
  ["2BHK rewiring", "₹68k+", "Materials & certification incl."],
  ["EV charger install", "₹14.5k", "Up to 15 m cable run"],
];

export const stats: [string, string][] = [
  ["2,100+", "Installations since 2012"],
  ["Every job", "Handed over with test readings"],
  ["24/7", "Emergency line"],
  ["Class A", "Licensed contractor"],
];

export const team = [
  { n: "Rakesh Pawar", r: "Supervisor", l: "Class-A contractor licence", y: "Since 2012" },
  { n: "Imtiaz Khan", r: "Senior electrician", l: "Wireman licence", y: "Since 2014" },
  { n: "Deepak More", r: "EV & lighting technician", l: "Wireman licence", y: "Since 2018" },
];

export const reviews = [
  { n: "Ritika S.", a: "2BHK, Versova", q: "They rewired our flat in eight days and handed us a test certificate for every circuit. First time an electrician has shown me numbers." },
  { n: "Studio manager", a: "Recording studio, Andheri West", q: "Lighting and power for two studios, finished on the date they promised. Zero hum on the lines." },
  { n: "Committee secretary", a: "Housing society, Powai", q: "Six EV chargers in our basement, with the load paperwork and the committee drawings done for us." },
];

export const faq: Record<string, [string, string][]> = {
  "Safety & licences": [
    ["Are your electricians licensed?", "Every electrician holds a state wireman licence, and our supervisor holds a Class-A contractor licence. Ask for the number on arrival; we're happy to show it."],
    ["Do I get a test certificate?", "Yes, for every rewiring, panel and EV job: insulation, continuity, polarity and RCD readings, signed by the supervisor."],
  ],
  "Faults & repairs": [
    ["Do you handle MCB tripping that keeps coming back?", "Yes. We trace the faulty circuit with an insulation tester instead of just swapping the breaker, and fix the actual cause."],
    ["Can you add circuits for an AC or EV charger?", "Yes. We check your sanctioned load first, then run a dedicated circuit with the right cable size and protection."],
  ],
  "Prices & booking": [
    ["Is there a call-out charge?", "₹399 for the visit and diagnosis, credited against any job. Labour after that is ₹650 an hour."],
    ["Do you work at night?", "The emergency line runs 24 hours. Planned work in shops and offices can be scheduled after closing."],
  ],
};
