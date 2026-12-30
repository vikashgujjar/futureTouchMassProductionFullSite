import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* BrightSpark Solar: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-08");
export const to = sitePaths("plumber-08");

export const info: SiteInfo = {
  business: "BrightSpark Solar",
  legalName: "BrightSpark Solar Energy Private Limited",
  industry: "plumbers-electricians",
  address: "3rd Floor, Iscon Cross Road, S.G. Highway, Ahmedabad 380015",
  city: "Ahmedabad",
  phone: "079 4005 5500",
  email: "solar@brightspark.in",
  hours: [["Mon – Sat", "9:30 am – 7 pm"], ["Service line", "Every day, 8 am – 8 pm"]],
  updated: "1 December 2026",
  deposit: "Home systems are booked with a 20% advance, 70% on delivery of panels and inverter, and 10% after commissioning. Commercial projects follow the milestones in the agreed proposal.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  size: string;
  from: string;
  photo: PhotoData;
  line: string;
  lead: string;
  benefits: [string, string][];
  kit: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "home-rooftop", name: "Home rooftop solar", size: "1–10 kW", from: "₹1.2 L before subsidy", photo: p.gallery[2],
    line: "Grid-connected systems for bungalows, row houses and villas.",
    lead: "A 3 kW system on an Ahmedabad roof makes around 420 units a month, enough to wipe out most family bills. We survey the roof by drone, design around shadows, install in three days and handle the subsidy and net-meter paperwork end to end.",
    benefits: [["Bill", "Most families pay only fixed charges"], ["Subsidy", "Central subsidy up to ₹78,000, subject to eligibility"], ["Payback", "Typically 3–4 years"], ["Warranty", "25-year panel performance warranty"]],
    kit: ["Tier-1 mono-PERC or TOPCon panels", "On-grid string inverter with Wi-Fi monitoring", "Hot-dip galvanised structure", "DC & AC protection, earthing and lightning arrestor", "Net meter (through DISCOM)"],
    steps: [["Drone survey", "Shadow analysis and structural check of your roof."], ["Proposal", "System size, generation estimate, subsidy and EMI options in writing."], ["Install", "Structure, panels and inverter installed in about three days."], ["Net meter & subsidy", "DISCOM inspection, net meter and subsidy claim filed for you."]],
    faq: [["Is my roof strong enough?", "Most RCC roofs are. Our survey includes a structural check, and we use elevated structures where needed."], ["How much roof do I need?", "About 80–100 sq ft of shadow-free roof per kW."]],
  },
  {
    slug: "housing-society", name: "Housing societies", size: "10–100 kW", from: "₹45,000 / kW", photo: p.gallery[3],
    line: "Common-area solar that cuts lift, pump and lighting bills.",
    lead: "Lifts, water pumps and common lights make up a society's largest bill. A common-area rooftop system can cut it by 60–80%. We prepare the structural note and committee presentation, and keep the system clean and monitored afterwards.",
    benefits: [["Common bill", "60–80% lower common-area bill"], ["Subsidy", "Group housing subsidy, subject to eligibility"], ["Approval", "Committee presentation & NOC draft prepared"], ["Care", "Cleaning & monitoring contract available"]],
    kit: ["Elevated structure to keep the terrace usable", "Commercial string inverters", "Remote monitoring for the committee", "Safety railing and walkways for cleaning", "Net meter on the common connection"],
    steps: [["Committee meeting", "We present savings, payback and roof plan to the committee."], ["Survey & design", "Structural check and layout that keeps the terrace usable."], ["Install", "Typically one to two weeks, with minimal disruption."], ["Hand over", "Monitoring access for the committee and a cleaning schedule."]],
    faq: [["Will residents lose terrace space?", "We use elevated structures so the terrace stays usable underneath."], ["Who maintains it?", "We offer an annual cleaning and monitoring contract, or train your staff."]],
  },
  {
    slug: "commercial-industrial", name: "Commercial & industrial", size: "50 kW – 1 MW", from: "₹38,000 / kW", photo: p.gallery[0],
    line: "Rooftop plants for factories, schools, hospitals and offices.",
    lead: "Factories and campuses use power in daylight, exactly when solar makes it. We design rooftop plants for textile units, schools, hospitals and warehouses across Gujarat, with accelerated depreciation benefits for businesses and payback that often lands under four years.",
    benefits: [["Savings", "₹4.6 L / year on a 50 kW textile unit"], ["Tax", "Accelerated depreciation for eligible businesses"], ["Payback", "Often under 4 years"], ["Finance", "Capex, EMI or third-party options"]],
    kit: ["Tier-1 panels sized to your sanctioned load", "Commercial inverters with zero-export control where needed", "SCADA / remote monitoring", "Walkways, lifelines and safety systems", "Generation guarantee in the contract"],
    steps: [["Energy study", "Twelve months of bills and your load profile analysed."], ["Design", "Layout, structure and electrical design with a generation estimate."], ["Install", "Executed in phases so production never stops."], ["Commission", "Testing, DISCOM approvals and remote monitoring live."]],
    faq: [["Will installation stop production?", "No. We work in phases and schedule the final connection during a planned shutdown."], ["Can you guarantee generation?", "Yes, our commercial contracts include a minimum annual generation figure."]],
  },
  {
    slug: "hybrid-battery", name: "Hybrid & battery backup", size: "3–15 kW", from: "₹1.9 L", photo: p.s.wiring,
    line: "Keep fans, lights and fridges on when the grid goes off.",
    lead: "A grid-tied system switches off during a power cut for safety. A hybrid system adds a battery and a hybrid inverter, so essential loads keep running from the sun and the battery, and you still export surplus to the grid on normal days.",
    benefits: [["Backup", "Essential loads run through power cuts"], ["Battery", "Lithium (LFP) with 6,000+ cycles"], ["Export", "Still net-metered on normal days"], ["Control", "App shows battery, solar and grid in real time"]],
    kit: ["Hybrid inverter", "LFP lithium battery bank", "Essential-load distribution board", "Tier-1 panels and galvanised structure", "App monitoring"],
    steps: [["Load list", "We list what must run during an outage and for how long."], ["Size", "Battery and inverter sized to those loads."], ["Install", "Essential loads moved to a separate board."], ["Test", "A simulated power cut to prove the changeover."]],
    faq: [["Is a battery worth it?", "If you have frequent or long cuts, yes. If outages are rare, a grid-tied system pays back faster."], ["Can I add a battery later?", "Yes, if we install a hybrid-ready inverter at the start."]],
  },
  {
    slug: "maintenance", name: "Cleaning & maintenance", size: "Any system", from: "₹2,400 / year", photo: p.gallery[1],
    line: "Panel cleaning, health checks and repairs for any installer's system.",
    lead: "Ahmedabad dust can cut generation by 15–25% in a few weeks. Our maintenance plans include scheduled panel cleaning, inverter health checks, thermal scans for faulty cells and a monthly generation report, whoever installed your system.",
    benefits: [["Generation", "Up to 25% recovered after cleaning"], ["Checks", "Inverter, wiring and earthing inspected"], ["Thermal", "Faulty cells found by thermal scan"], ["Report", "Monthly generation report"]],
    kit: ["Soft-brush, low-water panel cleaning", "Inverter and string checks", "Thermal imaging of panels", "Earthing and lightning-arrestor test", "Monthly generation report"],
    steps: [["Inspect", "Generation history and system condition checked."], ["Clean", "Panels cleaned with soft brushes and minimal water."], ["Test", "Strings, inverter and earthing tested; thermal scan done."], ["Report", "Findings and generation report sent to your phone."]],
    faq: [["How often should panels be cleaned?", "Every two to four weeks in dry months; less during the monsoon."], ["Do you service other companies' systems?", "Yes, after an initial health check."]],
  },
];

/** Indicative generation and savings by system size (4.7 units per kW per day, ₹7 per unit). */
export const sizes = [
  { kw: 2, units: "280", save: "₹1,960", cost: "₹1.2 L", subsidy: "₹60,000", payback: "2.6 yrs" },
  { kw: 3, units: "420", save: "₹2,940", cost: "₹1.75 L", subsidy: "₹78,000", payback: "2.7 yrs" },
  { kw: 5, units: "700", save: "₹4,900", cost: "₹2.75 L", subsidy: "₹78,000", payback: "3.4 yrs" },
  { kw: 10, units: "1,400", save: "₹9,800", cost: "₹5.2 L", subsidy: "₹78,000", payback: "3.8 yrs" },
];

export const subsidy: [string, string][] = [["1 kW", "₹30,000"], ["2 kW", "₹60,000"], ["3 kW and above", "₹78,000 (maximum)"]];

export const installs: [string, string, string, PhotoData][] = [
  ["5 kW", "Bungalow, Bodakdev", "Saves ₹5,100/month", p.hero],
  ["50 kW", "Textile unit, Surat", "Saves ₹4.6 L/year", p.about],
  ["3 kW", "Row house, Vadodara", "Saves ₹3,050/month", p.gallery[5]],
  ["120 kW", "School campus, Gandhinagar", "Saves ₹11 L/year", p.tall],
];

export const stats: [string, string][] = [["3,200+", "Rooftops powered"], ["18 MW", "Installed capacity"], ["21,000 t", "CO₂ avoided / yr"]];

export const journey: [string, string, string][] = [
  ["Day 1", "Free site survey", "Shadow analysis and structural check with a drone scan of your roof."],
  ["Day 10", "Install in 3 days", "Tier-1 panels, galvanised structure, certified electricians."],
  ["Day 24", "Net meter & go live", "We file DISCOM paperwork and subsidy claims on your behalf."],
  ["Day 30", "Monitor & save", "Track generation live on the app. Free cleaning for the first year."],
];

export const team = [
  { n: "Hardik Patel", r: "Founder & solar engineer" },
  { n: "Jignesh Shah", r: "Head of projects" },
  { n: "Ravi Chauhan", r: "Installation & safety lead" },
];

export const faq: Record<string, [string, string][]> = {
  "How solar works": [
    ["Will it work on cloudy or rainy days?", "Yes, at lower output. Over a year, monsoon months are balanced by strong summers. Our generation estimates already include local weather data."],
    ["What happens during a power cut?", "Grid-tied systems switch off for safety during outages. Add a hybrid inverter with batteries if you need backup."],
    ["How long do panels last?", "Panels carry a 25-year performance warranty and usually keep producing well beyond that. Inverters typically last 10–12 years."],
  ],
  "Subsidy & paperwork": [
    ["How does the subsidy work?", "Eligible homes can claim a central government subsidy, paid to your bank account after commissioning. We handle the portal registration, DISCOM approval and net-meter application. The final amount is set by the scheme at the time of approval."],
    ["Do I need my society's permission?", "For a shared roof, yes. We prepare the structural note and NOC draft your society committee needs."],
  ],
  "Costs & finance": [
    ["Can I pay in EMIs?", "Yes, through our banking partners, with options from 0% for selected tenures, subject to approval."],
    ["What does maintenance cost?", "Cleaning is free for the first year. After that, plans start at ₹2,400 a year."],
  ],
};
