import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* FlowRight Plumbing: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-01");
export const to = sitePaths("plumber-01");
const p2 = getPhotos("plumber-02");
const p3 = getPhotos("plumber-03");

export const info: SiteInfo = {
  business: "FlowRight Plumbing",
  legalName: "FlowRight Home Services Private Limited",
  industry: "plumbers-electricians",
  address: "Senapati Bapat Road, Pune 411016",
  city: "Pune",
  phone: "1800 209 4455",
  email: "help@flowright.in",
  hours: [["Emergencies", "24 hours, every day"], ["Office & quotes", "Mon – Sat, 8 am – 8 pm"]],
  updated: "1 December 2026",
  deposit: "We don't take deposits for repairs. Bathroom refits and pump installations need a 30% materials advance, stated in your quote and adjusted against the final bill.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  tag: string;
  name: string;
  from: string;
  time: string;
  photo: PhotoData;
  line: string;
  lead: string;
  signs: string[];
  steps: [string, string][];
  includes: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "leak-detection", tag: "V-01", name: "Leak detection & repair", from: "₹799", time: "60–90 min", photo: p.s.pipes,
    line: "Thermal imaging finds hidden leaks without breaking tiles.",
    lead: "A damp patch on the ceiling, a meter that keeps turning with every tap shut, a water bill that doubled. We find the leak with a thermal camera and an acoustic probe first, so we only open the one tile that needs opening.",
    signs: ["Damp patches or peeling paint", "Water meter moving with taps off", "Musty smell behind a wall", "Tank emptying faster than usual"],
    steps: [["Pressure test", "We isolate each line and watch the gauge to confirm there is a leak, and where."], ["Thermal scan", "A thermal camera shows the cold trail of escaping water behind tiles and plaster."], ["Pinpoint & open", "An acoustic probe narrows it to a 10 cm spot; only that tile comes off."], ["Repair & re-test", "The joint is replaced, the line pressure-tested for 30 minutes, and the tile re-fixed."]],
    includes: ["Pressure and thermal test", "One-tile opening and re-fixing", "Joint or pipe section replacement", "12-month workmanship guarantee"],
    faq: [["Will you break my floor?", "Usually just one tile, sometimes none. We find the leak before we open anything."], ["What if you can't find it?", "If the scan finds nothing, you pay only the ₹799 inspection and get a written report."]],
  },
  {
    slug: "blocked-drains", tag: "V-02", name: "Blocked drains", from: "₹649", time: "45–60 min", photo: p.s.fixtures,
    line: "High-pressure jetting clears kitchen and sewer lines in one visit.",
    lead: "Kitchen sinks that gurgle, a shower tray that floods, a society line that backs up every monsoon. We clear the blockage with a motorised spring or a high-pressure jetter, then show you the camera footage so you know it's really gone.",
    signs: ["Slow-draining sink or shower", "Gurgling sounds from drains", "Bad smell from floor traps", "Water backing up in the lowest drain"],
    steps: [["Find the choke", "We test each drain in turn to find which section is blocked."], ["Clear it", "A motorised spring for grease and hair, or a 3,000 psi jetter for main lines."], ["Camera check", "A small camera confirms the pipe is clear and shows any damage."], ["Flush & clean", "Hot-water flush, enzyme dose for kitchens, and a clean-up of the area."]],
    includes: ["Spring or jetting clearance", "Camera check on main lines", "Enzyme dose for kitchen lines", "30-day no-repeat guarantee"],
    faq: [["Do you use acid?", "Never. Acid damages PVC pipes and your plumber's lungs. We clear blockages mechanically."], ["Can you do a whole society line?", "Yes. Society jobs are quoted after a camera survey of the main line."]],
  },
  {
    slug: "bathroom-fittings", tag: "V-03", name: "Bathroom fittings", from: "₹499", time: "1–6 hours", photo: p.s.bath,
    line: "Mixers, showers, WCs and concealed cisterns installed right.",
    lead: "From a single dripping mixer to a full set of concealed fittings for a new bathroom. We fit to the manufacturer's instructions, seal properly and pressure-test every joint, so nothing seeps into your neighbour's ceiling a month later.",
    signs: ["Dripping taps or mixers", "Running WC cistern", "Low shower pressure", "Loose or wobbling fittings"],
    steps: [["Measure & check", "We check pressure, pipe sizes and wall depth before you buy anything."], ["Fit", "Fittings installed with thread seal and the right brackets for your wall."], ["Seal", "Silicone where it belongs, never as a substitute for a proper joint."], ["Test", "Every joint pressure-tested and every flush checked before we leave."]],
    includes: ["Fitting of customer-supplied parts", "Seals, tape and brackets", "Pressure test of new joints", "12-month workmanship guarantee"],
    faq: [["Can you supply the fittings?", "Yes, at the dealer price, or we fit what you've bought. We'll tell you if a part won't suit your pressure."], ["Do you do full bathroom refits?", "Yes, with our tiling partners. Refits are quoted after a site visit."]],
  },
  {
    slug: "geysers", tag: "V-04", name: "Geysers & water heaters", from: "₹599", time: "45–120 min", photo: p3.hero,
    line: "Repairs, replacements and solar heater servicing.",
    lead: "No hot water, a tripping geyser or rusty water from the hot tap. We repair element, thermostat and valve faults on the spot, descale tanks, and install new geysers with a proper safety valve and earthing.",
    signs: ["No hot water or lukewarm water", "Geyser tripping the MCB", "Rusty or smelly hot water", "Water leaking from the geyser"],
    steps: [["Safety check", "Power off, earth tested and the pressure-release valve checked."], ["Diagnose", "Element, thermostat and wiring tested one by one."], ["Repair or replace", "Faulty parts replaced with original spares; tank descaled if needed."], ["Commission", "Refilled, bled, temperature checked and the MCB rating confirmed."]],
    includes: ["Earthing and valve safety check", "Element or thermostat replacement (parts extra)", "Descaling on request", "Old geyser removed free on replacement"],
    faq: [["Do you service solar heaters?", "Yes: descaling, valve replacement and tube checks for most brands."], ["Should I repair or replace?", "If the tank is leaking or the geyser is over 8 years old, replacing is usually cheaper over time. We'll tell you honestly."]],
  },
  {
    slug: "pumps-tanks", tag: "V-05", name: "Water pumps & tanks", from: "₹699", time: "1–3 hours", photo: p2.gallery[0],
    line: "Pressure pumps, overhead tanks and float valves.",
    lead: "Low pressure on the top floor, a pump that runs dry, an overhead tank that overflows every morning. We service and install pressure pumps, booster systems, float valves and automatic level controllers.",
    signs: ["Weak pressure on upper floors", "Pump running but no water", "Overflowing overhead tank", "Pump humming or tripping"],
    steps: [["Measure", "Pressure and flow measured at the pump and at the furthest tap."], ["Service or size", "Existing pump serviced, or a new one sized to your building height."], ["Automate", "Float valve or automatic level controller fitted to stop overflow and dry running."], ["Test", "Full cycle tested from empty tank to cut-off."]],
    includes: ["Pressure and flow test", "Pump service (seals, capacitor, impeller)", "Level controller fitting on request", "12-month workmanship guarantee"],
    faq: [["Which pump do I need?", "It depends on height, distance and how many bathrooms run at once. We size it on site, not from a catalogue."], ["Do you clean tanks?", "Yes, mechanised cleaning with disinfection, ₹1,499 for tanks up to 1,000 litres."]],
  },
  {
    slug: "annual-maintenance", tag: "V-06", name: "Annual maintenance", from: "₹2,499/yr", time: "2 visits a year", photo: p.about,
    line: "Two check-ups a year and priority emergency response.",
    lead: "Two scheduled check-ups that catch leaks, worn washers and failing valves before they become 2 am emergencies, plus priority dispatch and 15% off any repair for the whole year.",
    signs: ["Older building or pipework", "Rented property you manage", "Recurring small leaks", "You'd rather never call at 2 am"],
    steps: [["First visit", "Every tap, trap, cistern, geyser and pump checked against a 40-point list."], ["Report", "A photo report of what we found and what can wait."], ["Small fixes", "Washers, cartridges and seals replaced during the visit at no labour charge."], ["Six-month visit", "Second check before the monsoon, plus priority dispatch all year."]],
    includes: ["2 scheduled visits", "40-point inspection report", "Free labour on minor fixes", "Priority emergency dispatch", "15% off all repairs"],
    faq: [["Does it cover parts?", "Labour for minor fixes is included; parts are charged at the dealer price."], ["Can I cover a rented flat?", "Yes. We send the reports to you and coordinate access with your tenant."]],
  },
];

export const team = [
  { n: "Sanjay Patil", r: "Founder · master plumber", y: "22 yrs" },
  { n: "Ganesh Kale", r: "Lead technician · leaks", y: "14 yrs" },
  { n: "Imran Shaikh", r: "Dispatch & drainage", y: "9 yrs" },
];

export const areas = ["Kothrud", "Baner", "Aundh", "Wakad", "Hinjewadi", "Viman Nagar", "Kharadi", "Hadapsar", "Koregaon Park", "Camp", "Pimpri", "Chinchwad", "Magarpatta", "Bavdhan", "Wagholi", "Sinhagad Road"];

export const reviews = [
  { n: "Aditya P.", a: "Baner", q: "Pipe burst at 2am. They were here by 2:40 and had it fixed before sunrise. Lifesavers." },
  { n: "Meenal K.", a: "Kothrud", q: "Transparent pricing, no upselling, and they cleaned up after themselves. Rare!" },
  { n: "Rohit S.", a: "Wakad", q: "Replaced our entire bathroom fitting in a day. Neat work and fair price." },
];

export const faq: Record<string, [string, string][]> = {
  "Emergencies": [
    ["How fast can you get here?", "Our average arrival is under 60 minutes across Pune and PCMC, day or night. We tell you the technician's name and live ETA when you call."],
    ["What should I do while I wait?", "Shut the main valve (usually near the meter or the overhead tank outlet), switch off the geyser, and move valuables away from the water."],
    ["Do you charge more at night?", "The call-out fee is ₹299 in the day and ₹499 between 10 pm and 7 am. Repair prices are the same."],
  ],
  "Prices & payment": [
    ["Do you quote before starting?", "Always. The technician diagnoses the problem and gives you a written price on WhatsApp before any work starts."],
    ["How can I pay?", "UPI, card or cash after the job. Societies and offices can pay by invoice."],
  ],
  "Guarantee": [
    ["What does the 12-month guarantee cover?", "If the same fault comes back within 12 months of our repair, we fix it free. Parts carry their manufacturer's warranty."],
    ["Are your plumbers employees?", "Yes, every technician is a trained, verified FlowRight employee in uniform, not a gig worker."],
  ],
};
