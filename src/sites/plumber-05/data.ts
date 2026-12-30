import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* AquaFix Pro: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-05");
export const to = sitePaths("plumber-05");

export const info: SiteInfo = {
  business: "AquaFix Pro",
  legalName: "AquaFix Pro Services Private Limited",
  industry: "plumbers-electricians",
  address: "42, 3rd Main Road, Besant Nagar, Chennai 600090",
  city: "Chennai",
  phone: "044 4211 3300",
  email: "care@aquafixpro.in",
  hours: [["Mon – Sat", "8 am – 8 pm"], ["Sunday", "9 am – 1 pm"], ["Care-plan members", "Priority 4-hour response"]],
  updated: "1 December 2026",
  deposit: "Repairs and tank cleaning are paid after the job. Waterproofing needs a 30% advance for materials, written on your quote. Care plans are paid yearly in advance.",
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
  short: string;
  from: string;
  saved: string;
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
    slug: "leak-detection", name: "Acoustic leak detection", short: "Leak detection", from: "₹1,199", saved: "Up to 400 L a day", photo: p.gallery[1],
    line: "Pinpoint hidden leaks in walls and floors to within 10 cm.",
    lead: "A hidden leak under a Chennai floor can run for months before the damp shows. Ground microphones hear the hiss of escaping water and a thermal camera sees its cold trail, so we mark the spot before opening a single tile.",
    signs: ["Water meter turning with every tap closed", "Damp skirting or bubbling paint", "Sump emptying faster than usual", "Warm spot on the floor (hot-water leak)"],
    steps: [["Listen", "Ground microphones and a correlator pick up the sound of escaping water."], ["See", "A thermal camera shows the temperature trail behind tiles and plaster."], ["Mark", "The leak is marked to within 10 cm; you see the readings on screen."], ["Fix", "One or two tiles lifted, the joint repaired and re-tested under pressure."]],
    includes: ["Acoustic and thermal survey", "Written report with photos", "Opening of up to two tiles", "Pressure re-test after repair"],
    faq: [["Will you break my tiles?", "Usually only one or two tiles directly over the leak. We carry matching grout and can help match tiles."], ["What if no leak is found?", "You pay only the survey fee and get a written report showing every line is sound."]],
  },
  {
    slug: "tap-repair", name: "Tap & mixer repair", short: "Taps & mixers", from: "₹399", saved: "About 30 L a day per drip", photo: p.s.fixtures,
    line: "Cartridges, washers and aerators, with low-flow upgrades on request.",
    lead: "A tap that drips once a second wastes around 11,000 litres a year. We repair taps, mixers and diverters with the right cartridges, and fit aerators that cut flow by up to half without anyone noticing.",
    signs: ["Dripping after you close the tap", "Mixer that won't hold temperature", "Stiff or wobbly handles", "Weak or sputtering flow"],
    steps: [["Inspect", "Cartridge, washer, seat and aerator checked."], ["Quote", "A fixed price sent to your phone before we start."], ["Repair", "Worn parts replaced with branded spares."], ["Tune", "Flow measured and aerators fitted if you'd like."]],
    includes: ["Cartridge or washer replacement", "Aerator clean or swap", "Flow-rate measurement", "90-day guarantee"],
    faq: [["Do you carry spares for all brands?", "For all common ones. If yours is rare, we tell you the part and price before ordering."], ["What is a low-flow aerator?", "A small insert in the tap spout that mixes air into the water. It feels the same but uses up to half the water."]],
  },
  {
    slug: "waterproofing", name: "Bathroom waterproofing", short: "Waterproofing", from: "₹14,500", saved: "Stops seepage for good", photo: p.s.bath,
    line: "Crystalline treatments that stop seepage for good.",
    lead: "Seepage from a bathroom above ruins ceilings and starts arguments with neighbours. We treat the floor and wet walls with a crystalline waterproofing system that grows into the concrete, then flood-test it for 48 hours before re-tiling.",
    signs: ["Damp patches on the ceiling below", "Efflorescence (white salt) on walls", "Tiles sounding hollow", "Musty smell that won't go"],
    steps: [["Survey", "Moisture meter readings to map where water is getting in."], ["Prepare", "Old grout and screed removed; joints and pipe entries sealed."], ["Treat", "Crystalline coating applied to floor and wet walls."], ["Flood test", "Water held on the floor for 48 hours before re-tiling."]],
    includes: ["Moisture mapping", "Crystalline treatment", "48-hour flood test", "5-year guarantee against seepage"],
    faq: [["Do you have to remove the tiles?", "For a lasting fix, yes, on the floor. Wall tiles can often stay if the seepage is from the floor."], ["How long will the bathroom be out of use?", "Four to six days, including the flood test."]],
  },
  {
    slug: "tank-cleaning", name: "Water-tank cleaning", short: "Tank cleaning", from: "₹1,299", saved: "Cleaner water, every tap", photo: p.gallery[3],
    line: "6-stage mechanised cleaning with UV disinfection.",
    lead: "Overhead tanks and sumps collect silt, algae and worse. Our six-stage process drains, scrubs, vacuums and disinfects your tank with UV, so the water at every tap is as clean as the supply that fills it.",
    signs: ["Sediment in buckets", "Smell from the taps", "Algae visible inside the tank", "More than six months since the last clean"],
    steps: [["Drain", "Water drained, with usable water pumped to a clean sump first."], ["Scrub", "Walls and floor scrubbed; sludge removed by vacuum."], ["Disinfect", "Anti-bacterial rinse and UV disinfection."], ["Refill", "Tank refilled; before-and-after photos sent to you."]],
    includes: ["6-stage mechanised cleaning", "UV disinfection", "Before-and-after photos", "Sump and overhead tank"],
    faq: [["How long does it take?", "About 2–3 hours for a typical 1,000–2,000 litre overhead tank, including UV disinfection."], ["How often should I clean my tank?", "Every six months, ideally before and after the north-east monsoon."]],
  },
  {
    slug: "water-audit", name: "Home water audit", short: "Water audit", from: "₹999", saved: "15–30% less water", photo: p.gallery[0],
    line: "Every tap, flush and pump measured, with a plan to use less.",
    lead: "With Chennai's water supply always under pressure, every litre counts. We measure flow at every outlet, check flush volumes, the pump and the sump, and give you a simple plan to cut usage, usually by 15–30%, without changing how you live.",
    signs: ["Tanker bills going up", "Sump running dry by evening", "Pump running for long periods", "Old 10-litre flush cisterns"],
    steps: [["Measure", "Flow at every tap and shower; flush volumes and pump run-time recorded."], ["Find", "Leaks, overflows and high-flow fittings identified."], ["Plan", "A one-page plan, ranked by litres saved per rupee."], ["Upgrade", "Aerators, dual-flush kits and float valves fitted if you choose."]],
    includes: ["Flow readings for every outlet", "Leak and overflow check", "One-page savings plan", "Optional upgrade fitting"],
    faq: [["Is it worth it for an apartment?", "Yes. Most flats have two or three easy fixes that save hundreds of litres a week."], ["Do you sell the fittings?", "We can supply them at cost, or you can buy them anywhere using our list."]],
  },
];

export const plans = [
  { n: "Drop", pr: "₹1,499", level: 30, f: ["1 inspection visit", "Tap & flush tune-up", "10% off repairs"] },
  { n: "Stream", pr: "₹3,999", level: 60, f: ["2 inspection visits", "Tank cleaning ×1", "Leak scan of 2 bathrooms", "20% off repairs"], hot: true },
  { n: "Ocean", pr: "₹7,499", level: 90, f: ["4 inspection visits", "Tank cleaning ×2", "Whole-home leak scan", "Free minor parts", "Priority 4-hour response"] },
];

export const promises: [string, string][] = [
  ["On time or ₹200 off", "If we're more than 15 minutes late, it comes off your bill."],
  ["Price before work", "A fixed quote you approve on your phone before we start."],
  ["Clean as we found it", "Shoe covers, drop sheets and a wipe-down after every job."],
  ["90-day guarantee", "If the same fault comes back, we fix it free."],
];

export const team = [
  { n: "K. Senthil Kumar", r: "Founder & lead technician", d: "Twenty years of finding leaks other plumbers missed." },
  { n: "Arjun Raman", r: "Waterproofing lead", d: "Runs every flood test himself before re-tiling." },
  { n: "Divya Krishnan", r: "Water audits & customer care", d: "Turns flow readings into a plan anyone can follow." },
];

export const reviews = [
  { n: "Pooja N.", a: "Adyar", q: "The geyser line leak was found in twenty minutes with their listening kit. One tile lifted, fixed, done." },
  { n: "Harish R.", a: "Velachery", q: "Booked the annual care plan after the first visit. Two tank cleanings and a leak fix, no extra cost." },
  { n: "Leena D.", a: "Anna Nagar", q: "Polite, quick, and the price on my phone was exactly what I paid. The audit cut our tanker orders in half." },
];

export const faq: Record<string, [string, string][]> = {
  "Leaks & repairs": [
    ["How does acoustic leak detection work?", "Sensitive ground microphones and thermal cameras pick up the sound and temperature signature of escaping water, so we can mark the leak before opening anything."],
    ["Will you break my tiles?", "Usually only one or two tiles directly over the leak. We carry matching grout and offer tile-matching from our partner store."],
  ],
  "Tanks & water quality": [
    ["How long does tank cleaning take?", "About 2–3 hours for a typical 1,000–2,000 litre overhead tank, including UV disinfection."],
    ["Do you clean sumps too?", "Yes. Sump and overhead tank together take about four hours."],
  ],
  "Plans & buildings": [
    ["What's in a care plan?", "Inspection visits, tank cleaning, leak scans and discounts on repairs, depending on the plan. Members get priority response."],
    ["Do you serve apartments and gated communities?", "Yes. We hold annual contracts with 40+ Chennai RWAs and handle building-wide riser leak audits."],
  ],
};
