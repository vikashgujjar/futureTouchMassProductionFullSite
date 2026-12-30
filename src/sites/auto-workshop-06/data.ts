import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* EV Care Hub: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-06");
export const to = sitePaths("auto-workshop-06");

export const info: SiteInfo = {
  business: "EV Care Hub",
  legalName: "EV Care Hub Pvt. Ltd.",
  industry: "car-workshops",
  address: "Survey No. 61, Baner–Balewadi Road, Pune 411045",
  city: "Pune",
  phone: "+91 20 6711 2200",
  email: "service@evcarehub.in",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Sunday", "10 am – 2 pm, health checks only"], ["Roadside help", "Pune city, 8 am – 10 pm"]],
  updated: "1 December 2026",
  deposit: "Battery module repairs need a 30% advance once you approve the quote, because replacement modules are ordered for your pack.",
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
  price: string;
  time: string;
  photo: PhotoData;
  line: string;
  lead: string;
  readings: [string, string][];
  includes: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "battery-health-check", code: "BAT-01", name: "Battery health check", price: "₹1,499", time: "90 min", photo: p.about,
    line: "Cell-level diagnostics and a state-of-health report you can share with insurers or buyers.",
    lead: "Your battery is most of your EV's value. We read the battery management system, measure every module's voltage under load, test insulation resistance and check the cooling, then give you a written state-of-health report in plain language.",
    readings: [["State of health", "% of original capacity"], ["Cell balance", "Spread between modules, mV"], ["Insulation", "Resistance to chassis, MΩ"], ["Thermal", "Coolant and sensor checks"]],
    includes: ["BMS data read and logged", "Module voltages measured under load", "Insulation resistance test", "Written state-of-health report"],
    steps: [["Plug in", "Diagnostic tool connected; BMS data read."], ["Load test", "Module voltages logged during a controlled drive."], ["Insulate", "High-voltage insulation tested."], ["Report", "State-of-health report sent to your phone."]],
    faq: [["How do you test battery health?", "We read the battery management system data and measure cell-level voltages under load, then give you a written state-of-health report."], ["How often should I check it?", "Once a year, and before you buy or sell a used EV."]],
  },
  {
    slug: "battery-module-repair", code: "BAT-02", name: "Battery module repair", price: "Quoted after diagnosis", time: "2 – 5 days", photo: p.s.tyres,
    line: "Faulty modules replaced instead of the whole pack, often at a fraction of the cost.",
    lead: "When one module in a pack fails, many owners are quoted for a whole new battery. For many packs we can open the pack in our high-voltage bay, replace only the faulty modules, balance them with the rest and reseal it, at a fraction of the cost.",
    readings: [["Diagnosis", "Faulty module identified"], ["Repair", "Module replaced and balanced"], ["Seal", "Pack resealed and pressure-tested"], ["Warranty", "12 months on the repair"]],
    includes: ["Pack opened in an isolated HV bay", "Faulty modules replaced", "Balancing with the remaining modules", "Seal and pressure test before refitting"],
    steps: [["Diagnose", "Health check pinpoints the weak module."], ["Quote", "A written quote, compared with a new pack."], ["Repair", "Module replaced in the HV bay; pack balanced."], ["Verify", "Sealed, tested and road-driven."]],
    faq: [["Can you repair a battery pack?", "For many packs, yes: we can replace faulty modules instead of the whole pack, often at a fraction of the cost."], ["Will it affect my battery warranty?", "If your pack is still under the manufacturer's warranty, claim it there first. We'll tell you if that's the better route."]],
  },
  {
    slug: "software-updates", code: "SW-03", name: "Software & OTA", price: "₹999", time: "45 min", photo: p.s.detailing,
    line: "Firmware updates, BMS resets and feature coding, done safely.",
    lead: "EVs are increasingly software. We install the manufacturer's updates your car has missed, reset and recalibrate the BMS after repairs, and code features your model supports, always with a backup of the original settings first.",
    readings: [["Firmware", "Manufacturer update files"], ["BMS", "Reset and recalibration"], ["Coding", "Features your model supports"], ["Backup", "Original settings saved first"]],
    includes: ["Backup of current software", "Missed updates installed", "BMS reset after repairs", "Feature coding on request"],
    steps: [["Backup", "Current settings saved."], ["Check", "Available updates compared with your version."], ["Update", "Installed on a stable power supply."], ["Verify", "Systems re-scanned and road-tested."]],
    faq: [["Will a software update void my warranty?", "No. We use the manufacturer's own update files and procedures."], ["Can you add features?", "Only those your car's hardware already supports. We'll tell you what's possible for your model."]],
  },
  {
    slug: "brakes-suspension", code: "CH-04", name: "Brakes & suspension", price: "₹2,499", time: "3 hours", photo: p.s.repair,
    line: "Regen-aware brake service and suspension built for the extra weight.",
    lead: "Regenerative braking means EV brake pads last ages but callipers can seize from lack of use, and battery weight works suspension harder. We clean and lubricate callipers, check discs for corrosion, and inspect bushes and dampers for the load they carry.",
    readings: [["Callipers", "Cleaned and lubricated"], ["Discs", "Corrosion checked"], ["Fluid", "Moisture tested"], ["Suspension", "Bushes and dampers inspected"]],
    includes: ["Calliper slides cleaned and greased", "Disc corrosion check", "Brake fluid test", "Suspension and alignment check"],
    steps: [["Lift", "Wheels off, everything inspected."], ["Service", "Callipers cleaned and lubricated."], ["Test", "Fluid and suspension checked."], ["Align", "Alignment checked; road test."]],
    faq: [["Why do EV brakes need servicing if pads last so long?", "Because callipers and discs rust when they're rarely used hard. A yearly clean keeps them working when you need them."], ["Are EV tyres different?", "Many are; heavier cars need tyres rated for the load. We'll check yours."]],
  },
  {
    slug: "thermal-system", code: "TH-05", name: "Thermal system", price: "₹3,499", time: "2 hours", photo: p.cta,
    line: "Coolant loop flush and heat-pump servicing to keep the battery at its happy temperature.",
    lead: "A battery ages fastest when it runs hot, and Pune summers are hot. We flush and refill the battery coolant loop with the specified fluid, test the pump and sensors, and service the heat pump and cabin AC that share the system.",
    readings: [["Coolant", "Flushed to manufacturer spec"], ["Pump", "Flow tested"], ["Sensors", "Temperatures compared"], ["Heat pump", "Pressures and operation checked"]],
    includes: ["Battery coolant flush and refill", "Pump flow test", "Temperature sensor check", "Heat pump and cabin AC service"],
    steps: [["Inspect", "Leaks, hoses and connections checked."], ["Flush", "Old coolant out, loop cleaned."], ["Refill", "Specified fluid in, air bled out."], ["Test", "Temperatures logged on a drive."]],
    faq: [["How often should coolant be changed?", "It depends on the model; most say every 4–5 years. We'll check your manual's interval."], ["Does heat really hurt the battery?", "Yes. Sustained high temperatures speed up battery ageing, which is why the cooling system matters."]],
  },
];

export const pack: number[] = [3.71, 3.72, 3.71, 3.70, 3.72, 3.71, 3.69, 3.71, 3.72, 3.71, 3.70, 3.71, 3.72, 3.68, 3.71, 3.70];

export const brands = ["Tata", "MG", "Hyundai", "Kia", "BYD", "Mahindra", "Citroën"];

export const plans: { n: string; price: string; f: string[] }[] = [
  { n: "Essential", price: "₹2,499 / year", f: ["Annual battery health report", "Brake & suspension check", "Software update assist"] },
  { n: "Plus", price: "₹5,999 / year", f: ["Everything in Essential", "Coolant & cabin filter", "Free pickup & drop, twice"] },
  { n: "Fleet", price: "Custom", f: ["Uptime-based SLA", "Telematics battery alerts", "Dedicated service bay"] },
];

export const team = [
  { n: "Omkar Joshi", r: "Founder · HV-certified technician", photo: p.team[2] },
  { n: "Neha Kulkarni", r: "Battery lab lead", photo: p.team[0] },
];

export const faq: Record<string, [string, string][]> = {
  "Warranty": [
    ["Will servicing outside the dealer void my warranty?", "No. Routine maintenance at an independent workshop doesn't void your warranty as long as approved parts and procedures are used. We document everything."],
    ["What if my battery is still under warranty?", "Then a fault should be claimed with the manufacturer. Our health report can help you make that claim."],
  ],
  "Battery": [
    ["How do you test battery health?", "We read the battery management system data and measure cell-level voltages under load, then give you a written state-of-health report."],
    ["Can you repair a battery pack?", "For many packs, yes: we can replace faulty modules instead of the whole pack, often at a fraction of the cost."],
    ["How can I make my battery last longer?", "Avoid sitting at 100% or near 0% for long, use fast charging when you need it rather than always, and keep the cooling system serviced."],
  ],
  "Visiting": [
    ["Which EVs do you service?", "Tata, MG, Hyundai, Kia, BYD, Mahindra and Citroën EVs, and most other models on Indian roads."],
    ["Can I charge while I wait?", "Yes. Our workshop runs on solar power and has chargers for customers."],
  ],
};
