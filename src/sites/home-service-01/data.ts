import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* SparkleClean Home Services: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-01");
export const to = sitePaths("home-service-01");

export const info: SiteInfo = {
  business: "SparkleClean Home Services",
  legalName: "SparkleClean Home Services",
  industry: "home-services",
  address: "14th Main, Sector 4, HSR Layout, Bengaluru 560102",
  city: "Bengaluru",
  phone: "+91 99001 12233",
  email: "hello@sparkleclean.in",
  hours: [["Cleaning slots", "8 am – 6 pm, 7 days"], ["Phone & WhatsApp", "8 am – 8 pm"], ["Re-clean requests", "Within 24 hours"]],
  updated: "1 December 2026",
  deposit: "You pay after the clean, by UPI, card or cash. Nothing is charged when you book.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "regular-cleaning",
    name: "Regular clean",
    tag: "From ₹899",
    photo: p.gallery[0],
    line: "Dusting, mopping, bathrooms and kitchen surfaces, weekly or fortnightly.",
    lead: "A regular clean keeps a lived-in home under control: dusting, sweeping and mopping, bathrooms cleaned and kitchen counters, sink and hob wiped down. Book once or set a weekly or fortnightly slot with the same cleaner.",
    facts: [["Price", "₹899 + ₹250 per room"], ["Crew", "1 cleaner"], ["Time", "2–3 hours for a 2BHK"], ["Repeat", "Weekly or fortnightly"]],
    faq: [["Can I have the same cleaner each time?", "Yes, for weekly and fortnightly bookings we keep the same cleaner wherever we can."], ["Do you wash dishes or do laundry?", "No, a regular clean covers cleaning only."]],
  },
  {
    slug: "deep-cleaning",
    name: "Deep clean",
    tag: "From ₹2,499",
    photo: p.s.cleaning,
    line: "Top-to-bottom cleaning with machines, from fans and grilles to grout.",
    lead: "A deep clean goes where a regular clean doesn't: fans and lights, window grilles, kitchen grease, bathroom scale and grout, under and behind furniture. A team of two or three brings machines and works through our room-by-room checklist.",
    facts: [["Price", "₹2,499 + ₹650 per room"], ["Crew", "2–3 cleaners"], ["Time", "About 4 hours for a 3BHK"], ["Checklist", "Room by room"]],
    faq: [["How often should I deep clean?", "Most homes do it two or three times a year, and before festivals."], ["Do you move furniture?", "Yes, beds, sofas and light furniture, so we can clean behind and under them."]],
  },
  {
    slug: "kitchen-cleaning",
    name: "Kitchen deep clean",
    tag: "From ₹1,799",
    photo: p.gallery[3],
    line: "Degreasing cabinets, chimney exterior and filter, tiles and appliances.",
    lead: "Kitchens collect grease faster than any other room. We degrease the hob, chimney exterior and filter, wall tiles and cabinet fronts, clean the sink and taps, and wipe the outside of your appliances. Add the inside of the fridge or oven if you like.",
    facts: [["Price", "From ₹1,799"], ["Crew", "2 cleaners"], ["Time", "2–3 hours"], ["Add-ons", "Inside fridge ₹349, inside oven ₹399"]],
    faq: [["Do you clean inside cabinets?", "Yes, if they're emptied before we arrive."], ["Is the chimney filter included?", "Yes, we soak and degrease the filter."]],
  },
  {
    slug: "bathroom-cleaning",
    name: "Bathroom deep clean",
    tag: "From ₹599 per bathroom",
    photo: p.gallery[4],
    line: "Descaling, grout scrubbing and sanitising every fixture.",
    lead: "Hard-water scale and stained grout don't come off with a quick wipe. We descale taps, showers and glass, scrub grout and floor tiles, and clean and disinfect the toilet, basin and fittings, using products that are safe on marble and chrome.",
    facts: [["Price", "From ₹599 per bathroom"], ["Crew", "1–2 cleaners"], ["Time", "About 1 hour each"], ["Products", "Safe on marble and chrome"]],
    faq: [["Can you remove old stains?", "Most hard-water and soap stains come off; we'll tell you honestly if a stain is permanent."], ["Do I need to provide anything?", "No, just water and power."]],
  },
  {
    slug: "move-in-out",
    name: "Move-in / move-out",
    tag: "From ₹3,499",
    photo: p.about,
    line: "An empty-home clean, top to bottom, so you hand over or move in with confidence.",
    lead: "An empty home is the best time for a thorough clean. We clean inside every wardrobe and cabinet, wash down tiles, doors and windows, and leave the kitchen and bathrooms ready to use, which helps when you're handing back a rented flat.",
    facts: [["Price", "₹3,499 + ₹800 per room"], ["Crew", "2–3 cleaners"], ["Home", "Empty, with water and power"], ["Includes", "Inside wardrobes and cabinets"]],
    faq: [["Can you come on the day I move out?", "Yes, book a slot after the movers leave."], ["Do you clean walls?", "We wipe washable walls; we can't remove marks from non-washable paint."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Booking & payment": [["When do I pay?", "After the clean, by UPI, card or cash. Nothing is charged when you book."], ["How is the price worked out?", "Each type of clean has a base price plus a price per room. Bathrooms are included."]],
  "On the day": [["Do I need to provide cleaning supplies?", "No. Our team brings eco-friendly products, machines and microfibre cloths."], ["Do I need to be home?", "Only to let the team in and do a walk-through at the end. Many customers leave a key with security."]],
  "Trust": [["Are your cleaners verified?", "Every cleaner is police-verified, trained in-house for three weeks and insured."], ["What if I'm not happy?", "Tell us within 24 hours and we'll come back to re-clean, free."]],
};
