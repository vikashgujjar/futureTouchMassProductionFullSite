import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* SUV Trails: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-06");
export const to = sitePaths("car-rental-06");

export const info: SiteInfo = {
  business: "SUV Trails",
  legalName: "SUV Trails",
  industry: "car-rentals",
  address: "Old Manali Road, Manali, Himachal Pradesh 175131",
  city: "Manali",
  phone: "+91 1902 252 525",
  email: "basecamp@suvtrails.in",
  hours: [["Season", "Mid-May to October"], ["Base camp yard", "6 am – 8 pm in season"], ["Recovery line", "24 hours in season"]],
  updated: "1 December 2026",
  deposit: "Every rig needs a refundable deposit of ₹25,000, collected at handover and refunded within 48 hours of return after the underbody check.",
};

export const links = [
  { label: "Rigs & routes", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** Rigs: name, clearance, wading, extra, seats, per day. */
export const rigs: [string, string, string, string, string, string, PhotoData][] = [
  ["Short-wheelbase 4×4", "252 mm", "760 mm", "Front & rear lockers", "4", "₹9,500", p.gallery[0]],
  ["Long-wheelbase 4×4", "232 mm", "760 mm", "Low range", "5", "₹8,200", p.tall],
  ["Seven-seat 4×4 SUV", "215 mm", "700 mm", "Rear diff lock", "7", "₹11,500", p.gallery[3]],
];

/** Routes: slug, name, distance, days, grade, highest point. */
export const routes: [string, string, string, string, string, string][] = [
  ["spiti-circuit", "Spiti circuit", "1,050 km", "9 days", "Hard", "4,590 m"],
  ["zanskar-valley", "Zanskar valley", "820 km", "7 days", "Hard", "5,090 m"],
  ["western-ghats", "Western Ghats", "640 km", "5 days", "Moderate", "1,650 m"],
  ["rann-of-kutch", "Rann of Kutch", "720 km", "4 days", "Easy", "120 m"],
];

const route = (slug: string) => routes.find((r) => r[0] === slug) as (typeof routes)[number];
const routeFacts = (slug: string): [string, string][] => { const r = route(slug); return [["Distance", r[2]], ["Days", r[3]], ["Grade", r[4]], ["Highest point", r[5]], ["Included", "GPX file and fuel-stop list"]]; };

export const services: Service[] = [
  {
    slug: "4x4-self-drive",
    name: "4×4 self-drive rigs",
    tag: "From ₹8,200 a day",
    photo: p.gallery[0],
    line: "Three trail-ready 4×4s with lockers, low range and recovery gear, from our Manali base camp.",
    lead: "Every rig leaves Manali with a 48-point trail check, fresh fluids, a full-size spare and recovery gear: straps, a shovel, a tyre inflator and a satellite messenger for places with no signal. Rigs going above 4,000 m also carry long-range tanks and an oxygen cylinder. You don't need off-road experience, but everyone gets the 45-minute trail briefing.",
    facts: [["From", "₹8,200 a day"], ["Check", "48-point trail check before every rental"], ["Recovery gear", "Straps, shovel, inflator, full-size spare, satellite messenger"], ["Deposit", "₹25,000, refunded within 48 hours"], ["Briefing", "45 minutes with a lead driver"]],
    faq: [["Do I need 4×4 experience?", "Not for Easy or Moderate routes. For Hard routes we ask for a 2-hour 4×4 briefing at our yard."], ["Can I collect the rig somewhere else?", "Rigs start and finish at Manali base camp."]],
  },
  {
    slug: "spiti-circuit",
    name: "Spiti circuit",
    tag: "1,050 km · 9 days · Hard",
    photo: p.gallery[2],
    line: "High passes, Kaza and Chandratal, with a satellite tracker in the rig above 4,000 m.",
    lead: "Nine days and just over a thousand kilometres through the high desert of Spiti, topping out at 4,590 m. Long-range tanks and an oxygen cylinder come standard on this route, and our recovery bases between Manali and Kaza reach most breakdowns in about three hours.",
    facts: routeFacts("spiti-circuit"),
    faq: [["When can I do Spiti?", "Mid-June to September, when the passes are open."], ["Do I need a permit?", "Yes for some stretches. We'll tell you what to carry."]],
  },
  {
    slug: "zanskar-valley",
    name: "Zanskar valley",
    tag: "820 km · 7 days · Hard",
    photo: p.gallery[5],
    line: "Remote valleys and river crossings, up to 5,090 m.",
    lead: "Seven days into one of the most remote valleys in the Himalaya. Expect rough tracks, river crossings and long stretches without signal. We send snorkel-equipped short-wheelbase rigs and brief you on reading water depth before you go.",
    facts: routeFacts("zanskar-valley"),
    faq: [["Which rig suits Zanskar?", "The short-wheelbase 4×4 with lockers and a snorkel."], ["How do I contact you with no signal?", "Every rig has a satellite messenger."]],
  },
  {
    slug: "western-ghats",
    name: "Western Ghats",
    tag: "640 km · 5 days · Moderate",
    photo: p.cta,
    line: "Forest tracks and ghat roads, best just after the monsoon.",
    lead: "Five days of forest tracks, ghat roads and red-earth trails, best from October to December when the hills are green and the tracks have dried out. Rigs for this route are moved to our partner yard near the start; ask when you book.",
    facts: routeFacts("western-ghats"),
    faq: [["Do you deliver the rig to the Ghats?", "Yes, at a transfer charge quoted when you book."], ["Is it suitable for beginners?", "Yes, after the trail briefing."]],
  },
  {
    slug: "rann-of-kutch",
    name: "Rann of Kutch",
    tag: "720 km · 4 days · Easy",
    photo: p.gallery[3],
    line: "Flat salt desert and village tracks: the gentlest route we map.",
    lead: "Four easy days across the white salt desert and the villages around it. No passes, no river crossings, just big skies. Best from November to February. Rigs are transferred to the start on request.",
    facts: routeFacts("rann-of-kutch"),
    faq: [["Is this a good first 4×4 trip?", "Yes, it's our easiest route."], ["When is the desert white?", "Usually November to February."]],
  },
];

export const prep: [string, string][] = [
  ["48-point trail check", "Every rig gets a full underbody inspection and fresh fluids before you collect it."],
  ["Recovery on call", "Five recovery bases from Manali to Kaza; average reach time three hours."],
  ["Trail briefing", "45 minutes with a lead driver on low range, hill descent and the recovery kit."],
];

export const faq: Record<string, [string, string][]> = {
  "Experience": [
    ["Do I need off-road experience?", "Not for Easy or Moderate routes. For Hard routes we ask for a 2-hour 4×4 briefing at our yard before you set off."],
    ["When is the season?", "Mid-May to October."],
  ],
  "Safety": [
    ["What recovery gear is in the car?", "Recovery straps, a shovel, a tyre inflator, a full-size spare and a satellite messenger for areas with no signal."],
    ["What if I break down in the mountains?", "Our recovery partners cover Himachal, Ladakh and Uttarakhand. Response time is usually under six hours, and about three hours between Manali and Kaza."],
  ],
  "Booking": [
    ["Is there a deposit?", "Yes, ₹25,000, refunded within 48 hours of return after the underbody check."],
    ["What's included with a route?", "A GPX file and a fuel-stop list."],
  ],
};
