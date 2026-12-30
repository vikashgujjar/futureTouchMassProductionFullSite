import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Handy Hero: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-07");
export const to = sitePaths("home-service-07");

export const info: SiteInfo = {
  business: "Handy Hero",
  legalName: "Handy Hero Home Repairs",
  industry: "home-services",
  address: "Baner Road, Baner, Pune 411045",
  city: "Pune",
  phone: "+91 98220 11223",
  email: "hello@handyhero.in",
  hours: [["Visits", "8 am – 8 pm, 7 days"], ["Phone & WhatsApp", "8 am – 8 pm"], ["Same-day jobs", "Book before 1 pm"]],
  updated: "1 December 2026",
  deposit: "Pay when the job is done, by UPI or cash. Minimum visit ₹299.",
};

export const links = [
  { label: "Price list", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "tv-mounting",
    name: "TV mounting",
    tag: "₹699",
    photo: p.gallery[2],
    line: "Wall-mount TVs up to 55 inches, level and secure, cables tidied.",
    lead: "We check the wall, mark the height with you, drill and fix the bracket, mount the TV and make sure it's level. Cables can be tidied into a channel. Brackets that came with the TV are fine; we can also bring one.",
    facts: [["Price", "₹699 (up to 55 inches)"], ["Larger TVs", "Ask us"], ["Cable channel", "Parts at MRP"], ["Time", "About 45 minutes"]],
    faq: [["Can you mount on plasterboard?", "Yes, with the right anchors, for lighter TVs."], ["Do you bring a bracket?", "Yes, if you need one, billed at MRP."]],
  },
  {
    slug: "electrical-fittings",
    name: "Lights & fans",
    tag: "₹349 per fitting",
    photo: p.team[2],
    line: "Ceiling fans, lights, switches and sockets fitted or replaced.",
    lead: "Our electricians fit and replace ceiling fans, lights, switches, sockets and doorbells. They test the circuit before and after, and tell you if they see anything unsafe.",
    facts: [["Price", "₹349 per fitting"], ["Includes", "Testing before and after"], ["Parts", "At MRP"], ["Warranty", "30 days"]],
    faq: [["Can you install a fan where there's no hook?", "Yes, we'll fit a ceiling hook if the slab allows it."], ["Do you do full rewiring?", "No, for bigger electrical work we'll refer you to a licensed contractor."]],
  },
  {
    slug: "plumbing-fixes",
    name: "Plumbing fixes",
    tag: "From ₹299",
    photo: p.gallery[3],
    line: "Leaking taps, flush tanks, shower heads and sink traps.",
    lead: "Small plumbing jobs that drip for months: leaking taps, running flush tanks, loose shower heads, blocked sink traps and new taps or health faucets. Washers and cartridges are billed at MRP.",
    facts: [["Leaking tap", "₹299"], ["Flush tank repair", "₹349"], ["New tap fitting", "₹299"], ["Parts", "At MRP"]],
    faq: [["Do you clear blocked drains?", "Sink traps, yes. For main drain blockages, we'll refer you to a plumber."], ["Can you fit taps I've bought?", "Yes."]],
  },
  {
    slug: "furniture-assembly",
    name: "Furniture assembly",
    tag: "₹799",
    photo: p.gallery[4],
    line: "Flat-pack wardrobes, beds, desks and shelves assembled and fixed.",
    lead: "We assemble flat-pack wardrobes, beds, desks and shelves, and fix tall units to the wall so they can't tip. We take the packaging down to your building's bin area.",
    facts: [["Price", "₹799 per large item"], ["Small items", "From ₹299"], ["Wall-fixing", "Included for tall units"], ["Packaging", "Taken away"]],
    faq: [["Can you dismantle furniture for a move?", "Yes, at the same price."], ["What if a part is missing?", "We'll tell you before we start, so you can get it from the seller."]],
  },
  {
    slug: "doors-locks",
    name: "Doors & locks",
    tag: "₹449",
    photo: p.team[1],
    line: "Doors that stick or won't close, hinges, handles and locks.",
    lead: "Our carpenters fix doors that stick, sag or won't latch: tightening or replacing hinges, planing the edge, fixing handles and fitting new locks and door stoppers.",
    facts: [["Price", "₹449 per door"], ["Locks", "Fitting ₹349, lock at MRP"], ["Includes", "Planing if needed"], ["Warranty", "30 days"]],
    faq: [["Can you fix a swollen door after the monsoon?", "Yes, by planing the edge; we'll seal it afterwards."], ["Do you change door locks?", "Yes."]],
  },
  {
    slug: "wall-hanging",
    name: "Pictures, mirrors & curtains",
    tag: "From ₹299",
    photo: p.about,
    line: "Frames, mirrors, shelves, curtain rods and blinds put up straight.",
    lead: "We hang frames, mirrors and shelves level and secure, and fit curtain rods and blinds. Bring the hardware or we'll bring anchors and screws suited to your wall.",
    facts: [["Pictures or mirrors", "₹399 for up to 4"], ["Curtain rods or blinds", "₹299 per window"], ["Shelves", "₹349 each"], ["Hardware", "At MRP"]],
    faq: [["Can you hang heavy mirrors?", "Yes, with heavy-duty anchors on solid walls."], ["Do you drill into tiles?", "Yes, with tile bits, carefully."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Prices": [["Are prices really fixed?", "Yes. You approve the price before work starts. Parts are billed at MRP."], ["Is there a minimum charge?", "Yes, ₹299 per visit. Add several jobs to one visit."]],
  "Booking": [["How soon can you come?", "Often the same day if you book before 1 pm."], ["Which areas do you cover?", "Pune city, PCMC and Hinjewadi."]],
  "Guarantee": [["What if the problem comes back?", "If the same problem comes back within 30 days, we fix it free."]],
};
