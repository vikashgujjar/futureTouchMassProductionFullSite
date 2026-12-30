import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* FleetCare: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-09");
export const to = sitePaths("auto-workshop-09");

export const info: SiteInfo = {
  business: "FleetCare",
  legalName: "FleetCare Workshop Pvt. Ltd.",
  industry: "car-workshops",
  address: "Plot C-17, TTC Industrial Area, MIDC Turbhe, Navi Mumbai 400705",
  city: "Navi Mumbai",
  phone: "+91 91670 00247",
  email: "ops@fleetcare.co.in",
  hours: [["Workshop bays", "Mon – Sat, 7 am – 11 pm"], ["Breakdown desk", "24 × 7, all year"], ["Fleet accounts", "Mon – Fri, 9:30 am – 6:30 pm"]],
  updated: "1 December 2026",
  deposit: "Contracts are billed per vehicle per month, in advance. Ad-hoc repairs for vehicles outside a contract are invoiced on completion, with parts above ₹25,000 needing a 50% advance.",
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
  sla: string;
  slaLabel: string;
  photo: PhotoData;
  line: string;
  lead: string;
  checklist: string[];
  steps: [string, string][];
  fits: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "preventive-maintenance", code: "PM-01", name: "Preventive maintenance", sla: "≤ 8 hr", slaLabel: "scheduled service turnaround", photo: p.gallery[5],
    line: "Km- and engine-hour-based service schedules synced with your telematics.",
    lead: "Breakdowns are expensive; services are cheap. We build a schedule for every vehicle from its kilometres and engine hours, pull the data straight from your telematics, and book each one into a bay before anything is due, so vehicles come in on your quiet days, not in the middle of a run.",
    checklist: ["Engine oil, filters and coolant to the maker's schedule", "Brake, clutch and suspension inspection", "Tyre pressure, tread depth and rotation", "Battery, alternator and wiring health check", "Under-body inspection for leaks and damage", "Digital job card with photos, shared the same day"],
    steps: [["Schedule", "Your telematics feed sets the due date for every vehicle."], ["Book", "We slot it into a bay on a day that suits your routes."], ["Service", "A fixed checklist, a technician's sign-off and photos."], ["Return", "Back on the road inside 8 hours, with the report on your dashboard."]],
    fits: ["LCVs and cargo vans", "HCVs and trucks", "School and staff buses", "Cab fleets"],
    faq: [["Do you work with any telematics provider?", "We read data from most common telematics systems through their exports or APIs. If yours isn't supported yet, we schedule from odometer readings until it is."], ["What if a vehicle misses its slot?", "We rebook it within the week and flag it on your dashboard, so a missed service never goes unnoticed."]],
  },
  {
    slug: "breakdown-recovery", code: "BR-24", name: "24/7 breakdown recovery", sla: "≤ 90 min", slaLabel: "breakdown response in the city", photo: p.gallery[3],
    line: "Mobile vans and tow trucks on the Mumbai–Pune and Mumbai–Nashik corridors.",
    lead: "When a vehicle stops, the clock starts. Our breakdown desk runs around the clock and dispatches the nearest mobile van or tow truck, fixes what can be fixed at the roadside, and tows the rest straight into a bay that's already waiting for it.",
    checklist: ["24 × 7 breakdown desk with one number", "Mobile service vans for roadside repairs", "Tow trucks for LCVs, HCVs and buses", "Live ETA shared with your control room", "Replacement-vehicle coordination on Enterprise plans", "Incident report with cause and cost"],
    steps: [["Call", "Your driver or control room calls one number, day or night."], ["Dispatch", "The nearest van or tow truck is sent, with a live ETA."], ["Fix or tow", "Repaired at the roadside where possible, towed in where not."], ["Report", "Cause, cost and photos on your dashboard."]],
    fits: ["Mumbai city and suburbs", "Navi Mumbai and Thane", "Mumbai–Pune corridor", "Mumbai–Nashik corridor"],
    faq: [["Is the 90-minute response guaranteed outside the city?", "The 90-minute target is for city limits. On the corridors we share a live ETA and our average response, which depends on distance and traffic."], ["Do you recover vehicles not under contract?", "Yes, at ad-hoc rates, though contract vehicles are always dispatched first."]],
  },
  {
    slug: "diagnostics-dpf", code: "DX-06", name: "Diagnostics & DPF", sla: "≤ 2%", slaLabel: "repeat-repair rate", photo: p.s.diagnostics,
    line: "BS-VI emission systems, DEF/SCR faults and DPF regeneration.",
    lead: "Modern BS-VI diesels are clean, but they're fussy. Clogged particulate filters, DEF dosing faults and SCR warnings can put a vehicle in limp mode mid-route. We read the fault codes, find the cause rather than the symptom, and fix it once.",
    checklist: ["Full fault-code scan and live data review", "DPF forced regeneration and cleaning", "DEF quality, dosing and SCR system checks", "EGR and turbo inspection", "Sensor testing and replacement", "Root-cause note on every repeat fault"],
    steps: [["Scan", "Fault codes and live data from every control unit."], ["Trace", "Test the system, not just the sensor that's shouting."], ["Fix", "Repair or regenerate, then a road test under load."], ["Watch", "We monitor the vehicle's data for repeats."]],
    fits: ["BS-VI diesel trucks", "BS-VI LCVs", "CNG cargo vehicles", "Diesel buses"],
    faq: [["Can you clean a DPF instead of replacing it?", "In most cases, yes. A forced regeneration or off-vehicle clean restores it unless the filter is cracked or melted."], ["Why does the DEF warning keep coming back?", "Usually poor-quality DEF, a failing dosing pump or a sensor fault. We test each one so it's fixed for good."]],
  },
  {
    slug: "compliance-fitness", code: "CF-12", name: "Compliance & fitness", sla: "1 calendar", slaLabel: "for every renewal in your fleet", photo: p.gallery[4],
    line: "RTO fitness, PUC, speed governors and AIS-140 tracking.",
    lead: "A vehicle with an expired fitness certificate or PUC is a vehicle off the road, and a fine waiting to happen. We track every renewal date across your fleet, prepare each vehicle for its inspection, and handle the paperwork, so nothing lapses.",
    checklist: ["Fitness certificate preparation and inspection", "PUC testing and renewal reminders", "Speed governor fitting and calibration", "AIS-140 vehicle tracking device support", "Reflective tape, lights and safety equipment checks", "Renewal calendar for your whole fleet"],
    steps: [["Track", "Every renewal date for every vehicle, on one calendar."], ["Prepare", "We fix what an inspector would fail, before the test."], ["Inspect", "We take the vehicle through its inspection."], ["Renew", "Certificates uploaded to your dashboard."]],
    fits: ["Goods carriers", "School buses", "Staff transport", "Tourist and cab permits"],
    faq: [["Do you take vehicles to the RTO for us?", "We prepare the vehicle and accompany it through the inspection process where that's allowed. Government fees are charged at cost."], ["Can you fit speed governors?", "Yes, approved devices fitted and calibrated to the speed your vehicle category requires."]],
  },
  {
    slug: "depot-technicians", code: "DT-40", name: "On-site depot technicians", sla: "≥ 95%", slaLabel: "parts availability, top 200 parts", photo: p.gallery[2],
    line: "Our technicians and a parts store at your depot, for the largest fleets.",
    lead: "For fleets of 250 vehicles and more, it's often faster to bring the workshop to you. We place technicians and a managed parts store at your depot, so routine jobs happen between shifts and vehicles never have to leave the yard.",
    checklist: ["Technicians placed at your depot, on your shifts", "Managed stock of your 200 most-used parts", "Daily walk-round checks before vehicles leave", "Minor repairs and services on site", "Heavy jobs routed to our Turbhe workshop", "Daily status report to your fleet manager"],
    steps: [["Survey", "We study your depot, routes and repair history."], ["Staff", "Technicians and a parts store sized to your fleet."], ["Run", "Daily checks and repairs between shifts."], ["Review", "A monthly review of uptime, costs and parts use."]],
    fits: ["Fleets of 250+ vehicles", "Logistics hubs", "Bus depots", "Cab operators"],
    faq: [["How many technicians would we need?", "That depends on fleet size, vehicle type and shift pattern. We size it after a depot survey."], ["Who owns the parts stock?", "We manage it; you're billed for parts as they're used."]],
  },
];

/** A sample job board, as a client sees it. */
export const jobs: [string, string, string, "ok" | "wip" | "road"][] = [
  ["MH-04-KL-2231", "Tata Ultra T.7", "PM service", "ok"],
  ["MH-04-JR-0918", "Ashok Leyland Dost", "Clutch replace", "wip"],
  ["MH-43-BG-5520", "Force Traveller", "Brake overhaul", "wip"],
  ["MH-04-HX-7741", "Eicher Pro 2049", "Breakdown tow", "road"],
  ["MH-12-QT-3392", "Maruti Eeco Cargo", "Fitness cert.", "ok"],
];

export const slas: [string, string, string, number][] = [
  ["Breakdown response (city)", "≤ 90 min", "97.8%", 0.978],
  ["Scheduled service turnaround", "≤ 8 hr", "99.1%", 0.991],
  ["Parts availability (top 200 parts)", "≥ 95%", "96.4%", 0.964],
  ["Repeat-repair rate", "≤ 2%", "1.3%", 0.65],
];

export const plans = [
  { n: "Starter", v: "10–49 vehicles", f: ["Scheduled preventive maintenance", "Monthly fleet report", "Business-hours breakdown recovery"] },
  { n: "Ops", v: "50–249 vehicles", f: ["Everything in Starter", "24/7 breakdown recovery", "Live dashboard & API", "Dedicated fleet advisor"], hot: true },
  { n: "Enterprise", v: "250+ vehicles", f: ["On-site depot technicians", "Parts inventory management", "SLA-backed uptime", "Telematics integration"] },
];

export const team = [
  { n: "Vasant Deshmukh", r: "Head of workshops · 31 years on heavy vehicles", photo: p.team[2] },
  { n: "Rhea Fernandes", r: "Senior technician · BS-VI diagnostics", photo: p.tall },
];

export const faq: Record<string, [string, string][]> = {
  "Contracts": [
    ["How is a contract priced?", "Per vehicle, per month, based on vehicle type, age and the plan you choose. We quote after a free audit of five of your vehicles."],
    ["Is there a lock-in?", "No lock-in beyond the first 90 days. After that, either side can end the contract with 30 days' notice."],
    ["What's the smallest fleet you take?", "Ten vehicles. Below that, you're welcome to use our workshop at ad-hoc rates."],
  ],
  "Uptime & response": [
    ["What does the 90-minute response cover?", "Breakdowns within city limits. On the Mumbai–Pune and Mumbai–Nashik corridors we share a live ETA instead."],
    ["How do I see where my vehicles are in the workshop?", "Every contract includes a live job board showing each vehicle's status, bay and expected ready time."],
  ],
  "Onboarding": [
    ["What happens in the free audit?", "A fleet engineer inspects five of your vehicles and shares a cost-per-kilometre benchmark against fleets like yours."],
    ["How long does onboarding take?", "About two weeks for most fleets: data hookup, a schedule for every vehicle, and a first round of inspections."],
  ],
};
