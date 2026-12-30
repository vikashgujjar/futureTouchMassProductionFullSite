import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Velocity Supercars: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-10");
export const to = sitePaths("car-rental-10");

export const info: SiteInfo = {
  business: "Velocity Supercars",
  legalName: "Velocity Supercars",
  industry: "car-rentals",
  address: "Old Airport Road, Bengaluru 560017 (garage by appointment)",
  city: "Bengaluru",
  phone: "+91 80 4600 1010",
  email: "drive@velocitysupercars.in",
  hours: [["Garage", "Tue – Sun, 10 am – 7 pm, by appointment"], ["Bookings", "Every day, 9 am – 9 pm"], ["Closed", "Mondays"]],
  updated: "1 December 2026",
  deposit: "Every self-drive booking needs a ₹5 lakh security hold on a credit card. It is pre-authorised, not charged, and released after the car is returned and checked.",
};

export const links = [
  { label: "Cars & experiences", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** The garage: car, power, 0–100 km/h, per day. */
export const garage: [string, string, string, string, PhotoData][] = [
  ["Flat-six track coupé", "518 hp", "3.2 s", "₹2,10,000", p.tall],
  ["Twin-turbo V8 coupé", "710 hp", "2.9 s", "₹2,80,000", p.hero],
  ["Lightweight V8 special", "765 hp", "2.8 s", "₹3,20,000", p.gallery[1]],
  ["Track-only hypercar", "800+ hp", "2.5 s", "Track days only", p.gallery[3]],
];

/** Experiences: slug, name, what, price. */
export const experiences: [string, string, string, string][] = [
  ["nandi-hills-run", "Nandi Hills sunrise run", "2 hrs · self-drive with lead car", "₹38,000"],
  ["coorg-weekend", "Coorg weekend", "48 hrs · route, stays & fuel", "₹3,90,000"],
  ["track-day", "Track day", "Half day at a racing circuit · instructor", "₹65,000"],
  ["proposal-package", "Proposal package", "Supercar + chauffeur + florals", "₹1,20,000"],
];

export const rules: [string, string][] = [
  ["Age 25+", "With a full licence held for at least 5 years."],
  ["Briefing", "A 30-minute car handover and controls walkthrough."],
  ["Deposit", "₹5 lakh hold on a credit card, released after return."],
  ["Track-only cars", "Some cars are driven only on circuit days, with an instructor."],
];

export const services: Service[] = [
  {
    slug: "self-drive-day",
    name: "Self-drive day",
    tag: "From ₹2,10,000 a day",
    photo: p.tall,
    line: "A supercar for a day on Bengaluru's roads, fully insured, after a 30-minute briefing.",
    lead: "Choose a car from the garage, sit through a 30-minute handover on the controls, launch modes and what not to do on Indian roads, and the day is yours. Every car is fully insured, and you can add an instructor to ride with you for the first hour.",
    facts: [["From", "₹2,10,000 a day"], ["Included", "Insurance, 200 km, 30-minute briefing"], ["Deposit", "₹5 lakh hold, not charged"], ["Drivers", "25+, licence held 5+ years"], ["Instructor", "Optional, first hour"]],
    faq: [["Can I take the car out of the city?", "Yes, within Karnataka, on the routes agreed at handover."], ["What if it rains?", "We'll move your day for free, or you can drive with care."]],
  },
  {
    slug: "nandi-hills-run",
    name: "Nandi Hills sunrise run",
    tag: "₹38,000",
    photo: p.gallery[0],
    line: "Two hours at dawn on the hill roads, self-drive behind our lead car.",
    lead: "Meet us before dawn, take the wheel of a supercar and follow our lead car up the hill roads to Nandi Hills for sunrise. It's two hours of driving on quiet roads, with breakfast at the top and a photographer on request.",
    facts: [["Price", "₹38,000"], ["Time", "2 hours, from before sunrise"], ["Format", "Self-drive behind a lead car"], ["Included", "Insurance, fuel, briefing"]],
    faq: [["How early is the start?", "Around 5 am, depending on the season."], ["Can a friend ride along?", "Yes, one passenger at no extra cost."]],
  },
  {
    slug: "coorg-weekend",
    name: "Coorg weekend",
    tag: "₹3,90,000",
    photo: p.gallery[4],
    line: "Forty-eight hours with a supercar, the route planned and the stays booked.",
    lead: "Two days in the coffee hills: we plan the route, book the stays and cover the fuel, and you drive. It's the longest time most people spend with one of our cars, and the best way to really get to know it.",
    facts: [["Price", "₹3,90,000"], ["Time", "48 hours"], ["Included", "Route, stays, fuel, insurance"], ["Deposit", "₹5 lakh hold, not charged"]],
    faq: [["Which cars can go to Coorg?", "Any car in the garage except the track-only hypercar."], ["What if we break down?", "Our support van follows within a few hours' reach, and we'll arrange help on the spot."]],
  },
  {
    slug: "track-day",
    name: "Track day",
    tag: "₹65,000",
    photo: p.gallery[2],
    line: "Half a day at a racing circuit: six timed laps with an instructor, then a hot lap from a pro.",
    lead: "The only way to drive a supercar properly is on a circuit. After a classroom briefing, you do six timed laps with a racing instructor beside you and telemetry on every lap, then ride along for a hot lap with a professional driver. The track-only hypercar is available on track days for members.",
    facts: [["Price", "₹65,000"], ["Time", "Half day"], ["Laps", "6 timed, with telemetry"], ["Instructor", "Beside you on every lap"], ["Extra", "A hot lap with a pro driver"]],
    faq: [["Do I need racing experience?", "No. The instructor adjusts the pace to you."], ["Which circuit?", "We confirm the circuit and date when you book."]],
  },
  {
    slug: "proposal-package",
    name: "Proposal package",
    tag: "₹1,20,000",
    photo: p.gallery[5],
    line: "A supercar, a chauffeur and florals for the moment you ask the question.",
    lead: "We'll arrive at the place you choose with a supercar dressed in flowers and a chauffeur in black tie, take you both somewhere beautiful, and keep out of the way. Tell us the plan and we'll fit around it.",
    facts: [["Price", "₹1,20,000"], ["Included", "Supercar, chauffeur, florals"], ["Time", "Up to 4 hours"], ["Planning", "Call with our host to plan the day"]],
    faq: [["Can you keep it a secret?", "Yes. We'll only talk to you."], ["Can we add a photographer?", "Yes, quoted on request."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Who can drive": [
    ["What are the requirements?", "Age 25 or over, with a full licence held for at least 5 years."],
    ["Is there a briefing?", "Yes, a 30-minute handover and controls walkthrough before every drive."],
  ],
  "Deposit & insurance": [
    ["How much is the deposit?", "₹5 lakh, pre-authorised on a credit card, not charged, and released after the car is returned and checked."],
    ["Are the cars insured?", "Fully. What you're liable for is set out in your booking confirmation."],
  ],
  "Track days": [
    ["Can I drive the track-only hypercar?", "Only on circuit days, with an instructor."],
  ],
};
