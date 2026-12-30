import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Precision Motorworks: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-02");
export const to = sitePaths("auto-workshop-02");

export const info: SiteInfo = {
  business: "Precision Motorworks",
  legalName: "Precision Motorworks LLP",
  industry: "car-workshops",
  address: "Plot 112, Udyog Vihar Phase IV, Gurugram 122015",
  city: "Gurugram",
  phone: "+91 124 456 7800",
  email: "atelier@precisionmotorworks.in",
  hours: [["Atelier", "Mon – Sat, 9 am – 7 pm"], ["Concierge collection", "Mon – Sat, 8 am – 8 pm"], ["Sunday", "By appointment"]],
  updated: "1 December 2026",
  deposit: "Performance work, body and paint, and parts ordered from Germany for your car need a 40% advance, which is adjusted against the final invoice.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  no: string;
  name: string;
  short: string;
  from: string;
  photo: PhotoData;
  line: string;
  lead: string;
  tolerances: [string, string][];
  includes: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "factory-diagnostics", no: "01", name: "Factory-level diagnostics", short: "Diagnostics", from: "₹4,500", photo: p.s.diagnostics,
    line: "The same dealer-grade diagnostic systems, run by technicians with fifteen years on them.",
    lead: "We run the manufacturer-level diagnostic software for each marque, log live data on a road test with the technician beside you, and trace faults to the wire or the component, so the fix is right the first time.",
    tolerances: [["Systems", "Dealer-grade, per marque"], ["Data", "Logged on a road test"], ["Tracing", "To the wire or component"], ["Report", "Signed, with part numbers"]],
    includes: ["Full vehicle scan, every control unit", "Live data logging on a road test", "Fault tracing with wiring diagrams", "Coding, retrofits and software updates on request"],
    steps: [["Interview", "You and the technician drive the car together."], ["Scan", "Every control unit read and logged."], ["Trace", "Faults followed to their source."], ["Report", "A signed report and a fixed price for the fix."]],
    faq: [["Can you code retrofits?", "Yes, on most models: lights, comfort features and accessories you've fitted. We check compatibility first."], ["Will a software update affect my warranty?", "No. We use the manufacturer's own update files and procedures."]],
  },
  {
    slug: "scheduled-servicing", no: "02", name: "Scheduled servicing", short: "Servicing", from: "₹14,500", photo: p.s.oil,
    line: "Condition-based service resets, OEM-spec oils and filters, and a digital service record.",
    lead: "Your car tells you when it wants a service. We do exactly what its condition-based schedule asks, with oils and filters to the manufacturer's approval codes, then reset the service indicators and add the visit to your digital service record.",
    tolerances: [["Oil", "To your car's approval code"], ["Parts", "OEM, with part numbers listed"], ["Record", "Digital service booklet"], ["Warranty", "2 years on parts"]],
    includes: ["Inspection I & II to manufacturer schedule", "Brake fluid and coolant tested and changed when due", "Spark plugs and filters", "Service indicators reset and record updated"],
    steps: [["Collect", "Concierge collection from home or office."], ["Inspect", "Condition-based items checked and photographed."], ["Service", "Fluids, filters and parts to spec."], ["Record", "Indicators reset; the digital booklet updated."]],
    faq: [["Will my manufacturer warranty stay valid?", "Yes. Servicing to schedule with OEM parts and approved fluids keeps it valid, and we record every part number."], ["Do you service MINI and Volkswagen too?", "Yes, both, alongside BMW, Mercedes-Benz, Audi and Porsche."]],
  },
  {
    slug: "performance-track", no: "03", name: "Performance & track", short: "Performance", from: "₹38,000", photo: p.gallery[4],
    line: "Stage 1–2 calibrations, suspension geometry and brakes, dyno-verified and road-tested.",
    lead: "More performance only matters if the car stays reliable. Every calibration we write is verified on the dyno and on the road, with logs you keep; suspension is corner-weighted and aligned, and brakes are upgraded before power goes up.",
    tolerances: [["Calibration", "Stage 1–2, dyno-verified"], ["Geometry", "Corner weighting and alignment"], ["Brakes", "Big brake kits, fluid and pads"], ["Logs", "Before and after, yours to keep"]],
    includes: ["Health check before any tune", "Dyno runs before and after", "Corner weighting and alignment", "Track-day preparation and check-over"],
    steps: [["Baseline", "Health check and a dyno run as it stands."], ["Plan", "Agree goals and the parts needed."], ["Build", "Calibration, brakes and geometry."], ["Verify", "Dyno and road validation, logs handed over."]],
    faq: [["Will a tune affect my warranty?", "It can. We'll explain exactly what your manufacturer covers before you decide, in writing."], ["Can you return the car to stock?", "Yes. We keep the original calibration and can restore it."]],
  },
  {
    slug: "body-paint", no: "04", name: "Body & paint", short: "Body & paint", from: "₹22,000 per panel", photo: p.s.paint,
    line: "Factory-colour matched refinishing in a downdraft booth, with ADAS recalibration.",
    lead: "We match your colour code by spectrophotometer, refinish in a downdraft booth and recalibrate the driver-assistance cameras and radars afterwards, so the car looks right and its safety systems see right.",
    tolerances: [["Match", "Colour code + spectrophotometer"], ["Booth", "Downdraft, temperature-controlled"], ["ADAS", "Recalibrated after repair"], ["Finish", "Ceramic protection on request"]],
    includes: ["Colour-code matching", "Paintless dent repair where possible", "ADAS calibration after repair", "Insurance claims handled with your insurer"],
    steps: [["Assess", "Damage measured and photographed."], ["Repair", "Panels repaired or replaced; dents pulled."], ["Refinish", "Colour matched and sprayed in the booth."], ["Calibrate", "Cameras and radars recalibrated and tested."]],
    faq: [["Do you work with insurers?", "Yes. We share the photographs and estimate with your insurer and handle the claim paperwork."], ["Why recalibrate ADAS?", "Bumpers and windscreens hold cameras and radars. A few millimetres out and lane-keeping or emergency braking can misjudge the road."]],
  },
  {
    slug: "pre-purchase-inspection", no: "05", name: "Pre-purchase inspection", short: "Inspection", from: "₹7,500", photo: p.s.repair,
    line: "A full inspection before you buy a used German car, with paint-depth readings and a scan.",
    lead: "A used German car can be a bargain or a money pit. Before you buy, we inspect it on the lift, scan every control unit, read paint depth panel by panel and check its service history, then tell you plainly what it will need.",
    tolerances: [["Scan", "Every control unit, fault history"], ["Paint", "Depth read panel by panel"], ["Lift", "Underbody, leaks, suspension"], ["Verdict", "Written report, honest costs"]],
    includes: ["Full diagnostic scan", "Paint-depth readings to find repaints", "Underbody, leak and suspension check", "Costed list of what it will need"],
    steps: [["Book", "Tell us where the car is; we arrange access."], ["Inspect", "Lift, scan, paint gauge and road test."], ["Report", "Photos and a written verdict the same day."], ["Advise", "A call to talk through the numbers."]],
    faq: [["Can you inspect the car at the seller's?", "We prefer our lift, but for cars in Delhi NCR we can inspect at the seller's premises with portable tools."], ["Will you tell me not to buy it?", "If that's the honest answer, yes."]],
  },
];

export const marques: { name: string; note: string; jobs: string[] }[] = [
  { name: "BMW", note: "From the E46 to the G-series", jobs: ["Condition-based service", "VANOS and oil-leak repair", "Coding and retrofits", "M-car track preparation"] },
  { name: "Mercedes-Benz", note: "C-Class to the S and AMG", jobs: ["Service A & B", "Airmatic suspension", "7G and 9G gearbox service", "Software updates"] },
  { name: "Audi", note: "A3 to RS and the Q range", jobs: ["Inspection service", "DSG and S tronic service", "quattro drivetrain", "Virtual cockpit updates"] },
  { name: "Porsche", note: "Air-cooled to the 992", jobs: ["Annual and major service", "PDK service", "Coolant pipe replacement", "Pre-purchase inspection"] },
];

export const protocol: [string, string][] = [
  ["Diagnose", "Factory-level scan, data logging and a road test with the technician."],
  ["Specify", "A written work order with OEM part numbers and a fixed price."],
  ["Execute", "Work torqued to spec and photographed at every stage."],
  ["Validate", "A second road test and a signed report before handover."],
];

export const reviews: [string, string, string][] = [
  ["The only independent I trust with the 911. They found a coolant pipe the dealer missed twice.", "S. Malhotra", "Porsche 911 Carrera S"],
  ["Brake job, alignment and a proper detail. Drove like it was new off the transporter.", "A. Rao", "BMW M340i"],
];

export const team = [
  { n: "Arjun Khanna", r: "Founder · master technician", photo: p.team[1] },
  { n: "Harpreet Singh", r: "Performance & dyno", photo: p.team[0] },
  { n: "Rohit Sehgal", r: "Diagnostics lead", photo: p.team[2] },
];

export const faq: Record<string, [string, string][]> = {
  "Appointments": [
    ["How does concierge collection work?", "We collect your car from anywhere in Delhi NCR, send you photos at check-in, and return it when the work is signed off."],
    ["How soon can you see my car?", "Usually within the week; diagnostics for a car that won't start, often the same day."],
  ],
  "Warranty & parts": [
    ["Will servicing here affect my manufacturer warranty?", "No, as long as the work follows the manufacturer's schedule with approved parts and fluids, which is how we work. Every part number is recorded."],
    ["Which parts do you use?", "OEM parts by default, with part numbers on your work order. Parts carry a 2-year warranty."],
  ],
  "Pricing": [
    ["Is the price fixed?", "Yes. After diagnosis you get a written work order with a fixed price. Anything new we find is quoted before we do it."],
    ["How do I pay?", "Bank transfer, UPI or card, when the car is returned."],
  ],
};
