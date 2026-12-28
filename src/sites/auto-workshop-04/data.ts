import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Pit Stop Express: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-04");
export const to = sitePaths("auto-workshop-04");

export const info: SiteInfo = {
  business: "Pit Stop Express",
  legalName: "Pit Stop Express Car Care Pvt. Ltd.",
  industry: "car-workshops",
  address: "Link Road, opp. Infiniti Mall, Andheri West, Mumbai 400053",
  city: "Mumbai",
  phone: "+91 86550 30030",
  email: "hello@pitstopexpress.in",
  hours: [["Andheri West & Thane", "7 am – 10 pm, 7 days"], ["Navi Mumbai", "8 am – 9 pm, 7 days"]],
  updated: "1 December 2026",
  deposit: "Menu services need no advance. Batteries and tyres reserved for a booked bay are held for 24 hours without payment.",
};

export const links = [
  { label: "Menu", href: to.services, key: "services" },
  { label: "How we're fast", href: to.about, key: "about" },
  { label: "Quick Qs", href: to.faq, key: "faq" },
  { label: "Pit lanes", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  price: string;
  min: number;
  photo: PhotoData;
  line: string;
  lead: string;
  laps: [string, string][];
  includes: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "express-oil-change", name: "Express oil change", price: "₹1,999", min: 20, photo: p.gallery[0],
    line: "Manufacturer-approved oil from a sealed can, new filter and a 21-point check.",
    lead: "The service most cars need most often, done properly and fast: the grade your manufacturer approves for your exact model, poured from a sealed can opened in front of you, a new oil filter, and a 21-point check while it drains.",
    laps: [["0:00", "Drive in; crew greets you at the window"], ["2:00", "Old oil drains; 21-point check starts"], ["12:00", "New filter fitted, fresh oil poured"], ["18:00", "Level checked, service sticker on"], ["20:00", "Keys back, report on WhatsApp"]],
    includes: ["Oil to your manufacturer's grade", "New oil filter", "Free 21-point check", "Service record stamped"],
    faq: [["Which oil do you use?", "Manufacturer-approved grades for your exact model, from sealed containers opened in front of you."], ["Do you change the air filter too?", "We check it on every visit and replace it only if it's due, after asking you."]],
  },
  {
    slug: "battery-swap", name: "Battery swap & test", price: "₹3,899+", min: 15, photo: p.s.diagnostics,
    line: "Battery and charging system tested; a new battery fitted and the old one recycled.",
    lead: "A slow start in the morning is usually a battery asking to retire. We test the battery, alternator and starter in under five minutes, and if it needs replacing, fit a new one with the right capacity for your car and recycle the old one.",
    laps: [["0:00", "Drive in, bonnet up"], ["3:00", "Battery, alternator and starter tested"], ["6:00", "Old battery out, terminals cleaned"], ["12:00", "New battery in, settings restored"], ["15:00", "Keys back, warranty card on WhatsApp"]],
    includes: ["Battery, alternator and starter test", "Correct capacity for your car", "Terminals cleaned and protected", "Old battery recycled"],
    faq: [["Will I lose my radio settings?", "No. We keep the car powered while we swap the battery."], ["What warranty do batteries have?", "The manufacturer's, usually 2 to 4 years, registered at the time of fitting."]],
  },
  {
    slug: "tyre-rotation-balance", name: "Tyre rotation & balance", price: "₹799", min: 25, photo: p.s.tyres,
    line: "Tyres rotated, wheels balanced and pressures set, so they wear evenly.",
    lead: "Front tyres wear faster than the rear. Rotating them every 5,000–10,000 km evens the wear and makes the set last longer. We rotate, balance each wheel on the machine and set the pressures for your load.",
    laps: [["0:00", "Drive onto the lift"], ["3:00", "Wheels off, tread depth measured"], ["10:00", "Wheels balanced on the machine"], ["20:00", "Rotated and torqued to spec"], ["25:00", "Pressures set, keys back"]],
    includes: ["Tread depth measured on every tyre", "Rotation to the right pattern", "Computerised balancing", "Pressures set and nuts torqued"],
    faq: [["How often should I rotate?", "Every 5,000–10,000 km, or at every other oil change."], ["Do you do wheel alignment?", "Not in the 30-minute menu. We'll tell you if it's needed and book it at a partner workshop."]],
  },
  {
    slug: "ac-gas-top-up", name: "AC gas top-up", price: "₹1,499", min: 30, photo: p.s.repair,
    line: "Leak check, refrigerant topped up to the right weight, and vent temperature tested.",
    lead: "Mumbai summers and a weak AC don't mix. We check the system for leaks, recover and weigh the gas, top it up to exactly what your car's label says, and measure the air temperature at the vents before and after.",
    laps: [["0:00", "Drive in, AC on full"], ["3:00", "Vent temperature measured, leak check"], ["8:00", "Gas recovered and weighed"], ["24:00", "Topped up to the label weight"], ["30:00", "Vent temperature re-tested, keys back"]],
    includes: ["Leak check", "Gas topped up by weight", "Vent temperature before and after", "Cabin filter checked"],
    faq: [["What if there's a leak?", "We'll show you where it is and quote the repair; topping up a leaking system wastes your money."], ["Do you clean the cabin filter?", "We check it, and replace it for ₹349 if it's clogged, after asking you."]],
  },
  {
    slug: "wiper-bulb-replacement", name: "Wiper & bulb replacement", price: "₹499+", min: 10, photo: p.gallery[5],
    line: "Wiper blades and bulbs swapped in minutes, with headlight aim checked.",
    lead: "Small parts, big safety. Before the monsoon, or the moment a bulb blows, drive in: we fit the right blades and bulbs for your model and check the headlight aim against the wall chart.",
    laps: [["0:00", "Drive in"], ["2:00", "Blades and bulbs checked"], ["5:00", "New parts fitted"], ["8:00", "Headlight aim checked"], ["10:00", "Keys back"]],
    includes: ["Correct blades for your model", "Bulbs swapped in pairs", "Headlight aim checked", "Washer fluid topped up"],
    faq: [["Why replace bulbs in pairs?", "So both sides shine with the same brightness and colour, and the other one isn't about to go."], ["Do you have blades for every car?", "For almost every car sold in India in the last 15 years."]],
  },
  {
    slug: "express-wash-vacuum", name: "Express wash & vacuum", price: "₹399", min: 20, photo: p.s.paint,
    line: "Foam wash, hand dry and a full cabin vacuum, while you grab a chai.",
    lead: "Add it to any service or come in just for this: a foam wash, hand dry with clean microfibre, tyres dressed, windows inside and out, and a full vacuum of the cabin and boot.",
    laps: [["0:00", "Foam on"], ["5:00", "Rinse and hand dry"], ["10:00", "Glass inside and out"], ["15:00", "Cabin and boot vacuumed"], ["20:00", "Tyres dressed, keys back"]],
    includes: ["Foam wash and rinse", "Hand dry with clean microfibre", "Glass inside and out", "Cabin and boot vacuumed"],
    faq: [["Can I add it to an oil change?", "Yes, and it runs alongside, so the 30 minutes still holds."], ["Do you polish?", "Not in the express wash. It's a clean, not a detail."]],
  },
];

export const branches: { n: string; a: string; h: string; wait: number; lanes: number; map: string }[] = [
  { n: "Andheri West", a: "Link Road, opp. Infiniti Mall", h: "7 am – 10 pm", wait: 6, lanes: 4, map: "https://maps.google.com/?q=Link+Road+Andheri+West+Mumbai" },
  { n: "Thane", a: "Ghodbunder Road, Kasarvadavali", h: "7 am – 10 pm", wait: 3, lanes: 3, map: "https://maps.google.com/?q=Ghodbunder+Road+Kasarvadavali+Thane" },
  { n: "Navi Mumbai", a: "Palm Beach Road, Sanpada", h: "8 am – 9 pm", wait: 11, lanes: 3, map: "https://maps.google.com/?q=Palm+Beach+Road+Sanpada+Navi+Mumbai" },
];

export const team = [
  { n: "Aditya Patil", r: "Operations · Andheri pit lane", photo: p.team[2] },
  { n: "Sameer Shaikh", r: "Crew chief · Thane", photo: p.team[1] },
];

export const faq: Record<string, [string, string][]> = {
  "The 30 minutes": [
    ["What if it takes longer than 30 minutes?", "If a menu service runs past 30 minutes from when we start, that service is on us. Repairs found during the check are always quoted first."],
    ["When does the clock start?", "When your car reaches the bay. If there's a queue, the board at the entrance shows the wait before you join it."],
  ],
  "Walk-ins & booking": [
    ["Do I need an appointment?", "No. Pull into any lane. Booked bays go first, so booking guarantees you skip the queue."],
    ["Which branch is fastest right now?", "Each branch shows its current wait on the board at the entrance; call the helpline and we'll tell you."],
  ],
  "Parts & warranty": [
    ["Which oil do you use?", "Manufacturer-approved grades for your exact model, from sealed containers opened in front of you."],
    ["Does it affect my car's warranty?", "No. We use approved parts and fluids and stamp your service record, so your manufacturer warranty stays valid."],
    ["How do I pay?", "Card, UPI or cash at the window. You get a digital report on WhatsApp."],
  ],
};
