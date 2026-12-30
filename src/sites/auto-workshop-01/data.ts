import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Torque Garage: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-01");
export const to = sitePaths("auto-workshop-01");

export const info: SiteInfo = {
  business: "Torque Garage",
  legalName: "Torque Garage Automotive Pvt. Ltd.",
  industry: "car-workshops",
  address: "41, 2nd Stage, Peenya Industrial Area, Bengaluru 560058",
  city: "Bengaluru",
  phone: "+91 98450 12345",
  email: "bays@torquegarage.in",
  hours: [["Mon – Sat", "8:30 am – 8 pm"], ["Sunday", "9 am – 2 pm"], ["Pickup", "Free within 10 km"]],
  updated: "1 December 2026",
  deposit: "Clutch overhauls, gearbox work and parts we must order for your car need a 30% advance, which is adjusted against the final invoice.",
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
  from: string;
  time: string;
  photo: PhotoData;
  line: string;
  lead: string;
  spec: [string, string][];
  checks: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "engine-diagnostics", no: "01", name: "Engine diagnostics", from: "₹999", time: "60 min", photo: p.s.diagnostics,
    line: "OBD-II scan, compression and leak-down tests on every make.",
    lead: "A warning light is a symptom, not a diagnosis. We read every module on the car, log live data on a road test, and run compression and leak-down tests when the numbers don't add up, so you pay to fix the cause and not to guess at it.",
    spec: [["Scan", "Every module, all makes"], ["Live data", "Logged on a road test"], ["Mechanical", "Compression & leak-down"], ["Report", "Video + written, same day"]],
    checks: ["Fault codes read and explained in plain words", "Freeze-frame and live sensor data", "Compression and leak-down where needed", "Written estimate before any repair"],
    steps: [["Listen", "You tell us what the car does, and when."], ["Scan", "Every module read; live data logged on a road test."], ["Test", "Mechanical tests to confirm the cause."], ["Explain", "A video and a written report, with a fixed estimate."]],
    faq: [["Is the ₹999 adjusted if I do the repair here?", "Yes. If you approve the repair with us, the scan fee comes off the invoice."], ["Can you clear the warning light?", "We can, but we won't do it without finding the cause first. A cleared light comes back."]],
  },
  {
    slug: "mechanical-repair", no: "02", name: "Mechanical repair", from: "₹2,450", time: "Same day – 3 days", photo: p.s.repair,
    line: "Clutch, suspension, timing belts and gearbox overhauls.",
    lead: "From a worn clutch to a full gearbox rebuild, our mechanics strip, measure and replace only what is out of spec. Every worn part is filmed before it comes off and handed back to you in a bag after.",
    spec: [["Clutch overhaul", "From ₹7,800"], ["Brake pads", "From ₹2,450, front axle"], ["Parts", "Genuine or OEM-equivalent"], ["Warranty", "12 months on workmanship"]],
    checks: ["Worn parts filmed before removal", "Old parts returned to you", "Torque settings to the manufacturer's spec", "Road test before handover"],
    steps: [["Inspect", "Lift, strip and measure what's worn."], ["Approve", "A video of every worn part and a fixed price."], ["Repair", "Parts fitted and torqued to spec."], ["Road test", "Driven by the mechanic who did the work."]],
    faq: [["Do you use genuine parts?", "Genuine parts by default. If you'd rather use an OEM-equivalent brand to save money, we'll quote both."], ["How long does a clutch take?", "Usually one working day for hatchbacks and sedans."]],
  },
  {
    slug: "periodic-service", no: "03", name: "Periodic service", from: "₹2,899", time: "4 – 6 hours", photo: p.s.oil,
    line: "Oil, filters, plugs and a 60-point check in a single visit.",
    lead: "The service your manual asks for, done to the book: the right grade of oil from a sealed can, new filters and plugs where due, and a 60-point check whose results you get on your phone before you pick the car up.",
    spec: [["Basic, hatchback", "₹2,899"], ["Comprehensive, sedan", "₹5,499"], ["Checks", "60 points, photographed"], ["Pickup", "Free within 10 km"]],
    checks: ["Oil grade to your manufacturer's spec", "Oil, air and cabin filters as due", "60-point check with photos", "Service record stamped and kept digitally"],
    steps: [["Pickup", "We collect the car from home or office."], ["Service", "Fluids, filters and plugs as your manual asks."], ["Check", "60 points photographed and sent to you."], ["Return", "Washed, stamped and dropped back."]],
    faq: [["Will this affect my warranty?", "No. Servicing to the manufacturer's schedule with approved parts keeps your warranty intact, and we stamp your book."], ["Do you open the oil can in front of me?", "If you're here, yes. Otherwise it's on the video."]],
  },
  {
    slug: "fabrication-welding", no: "04", name: "Fabrication & welding", from: "₹1,800", time: "1 – 5 days", photo: p.gallery[1],
    line: "Exhaust work, chassis repair and custom brackets.",
    lead: "Our fabrication bay handles what most service centres send out: rusted floor pans, cracked exhaust manifolds, snapped mounts and custom brackets for accessories. MIG and TIG welding, done in-house and painted against rust.",
    spec: [["Welding", "MIG & TIG, steel and stainless"], ["Exhaust", "Repairs and full systems"], ["Chassis", "Rust repair, floor pans"], ["Finish", "Primed and rust-proofed"]],
    checks: ["Damage photographed and measured", "Metal cut back to sound steel", "Welds ground and primed", "Rust-proofing on every repair"],
    steps: [["Assess", "We cut back rust to see how far it goes."], ["Quote", "Photos and a fixed price before we weld."], ["Fabricate", "New metal formed and welded in."], ["Protect", "Primed, sealed and rust-proofed."]],
    faq: [["Can you make a custom bracket?", "Yes. Bring the part or the idea; we'll measure, quote and fabricate."], ["Is welded chassis repair safe?", "When rust is cut back to sound steel and new metal is properly welded, yes. Severe structural damage we'll tell you about honestly."]],
  },
  {
    slug: "brakes-suspension", no: "05", name: "Brakes & suspension", from: "₹2,450", time: "2 – 6 hours", photo: p.s.tyres,
    line: "Pads, discs, shocks and bushes, with alignment after.",
    lead: "Bengaluru's roads are hard on suspension. We check every bush, link and shock on the lift, measure discs and pads, and finish with a wheel alignment so the car drives straight and the new parts wear evenly.",
    spec: [["Brake pads", "From ₹2,450, front axle"], ["Discs", "Measured, skimmed or replaced"], ["Shocks", "Pair replacement"], ["Alignment", "Included with suspension work"]],
    checks: ["Pads and discs measured", "Brake fluid tested for moisture", "Bushes, links and shocks checked on the lift", "Alignment after suspension work"],
    steps: [["Lift", "Every joint and bush checked under load."], ["Measure", "Pads, discs and fluid tested."], ["Replace", "Worn parts swapped in pairs."], ["Align", "Wheel alignment and a road test."]],
    faq: [["Why replace shocks in pairs?", "So both sides damp the same; one new shock with one old one makes the car pull and wear unevenly."], ["How often should brake fluid change?", "Every two years, whatever the mileage. Fluid absorbs moisture and boils sooner."]],
  },
];

export const bays: [string, string, string, "live" | "done" | "free"][] = [
  ["01", "Polo GT", "Clutch overhaul", "live"],
  ["02", "Creta", "Periodic service", "done"],
  ["03", "Swift", "Diagnostics", "live"],
  ["04", "", "", "free"],
  ["05", "Thar", "Suspension", "live"],
  ["06", "Innova", "Brakes", "done"],
  ["07", "City", "Timing belt", "live"],
  ["08", "Nexon", "Periodic service", "live"],
  ["09", "", "", "free"],
  ["10", "Seltos", "Alignment", "done"],
  ["11", "XUV700", "Exhaust weld", "live"],
  ["12", "Baleno", "Periodic service", "live"],
  ["13", "Fortuner", "Diagnostics", "done"],
  ["14", "", "Paint booth", "free"],
];

export const reviews: [string, string][] = [
  ["Clutch replaced, diagnosed a dodgy engine mount nobody else caught. Fair price, no upsell.", "Vikram · Polo GT"],
  ["They sent videos of every worn part before touching anything. That's how you earn trust.", "Neha · Creta"],
  ["Third car I've brought here. Wouldn't take it anywhere else in the city.", "Rahul · Thar"],
];

export const team = [
  { n: "Suresh Rao", r: "Founder · since 2004", photo: p.team[2] },
  { n: "Kavya Reddy", r: "Head of diagnostics", photo: p.team[0] },
  { n: "Manjunath Gowda", r: "Workshop foreman", photo: p.team[1] },
];

export const faq: Record<string, [string, string][]> = {
  "Booking & pickup": [
    ["Do I need an appointment?", "It helps. Booked bays go first, but walk-ins are taken whenever a bay is free."],
    ["Is pickup really free?", "Yes, within 10 km of Peenya. Beyond that, pickup is charged by distance and quoted when you book."],
    ["Can I wait at the workshop?", "Of course. There's coffee, Wi-Fi, and you're welcome to stand next to your car while we work."],
  ],
  "Prices & approval": [
    ["Will the bill match the estimate?", "Yes. We give you a written estimate before any spanner turns, and nothing is added without your approval."],
    ["Are prices inclusive of GST?", "Prices are labour plus parts; GST is added on the invoice."],
    ["How do I pay?", "UPI, card, bank transfer or cash, when you collect the car."],
  ],
  "Warranty & parts": [
    ["What warranty do I get?", "12 months on our workmanship, plus the manufacturer's warranty on parts."],
    ["Do I get my old parts back?", "Always, in a bag in the boot, unless you tell us to dispose of them."],
  ],
};
