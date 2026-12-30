import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Ohm & Co.: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-10");
export const to = sitePaths("plumber-10");

export const info: SiteInfo = {
  business: "Ohm & Co.",
  legalName: "Ohm & Co. Electrical Craftsmen",
  industry: "plumbers-electricians",
  address: "House 212, Rua de Ourém, Fontainhas, Panaji, Goa 403001",
  city: "Panaji",
  phone: "+91 832 246 0912",
  email: "studio@ohmandco.in",
  hours: [["Studio visits", "Tue – Sat, 10 am – 6 pm, by appointment"], ["Letters & calls", "Answered within a week"]],
  updated: "1 December 2026",
  deposit: "Commissions begin with a 30% deposit after the drawing is approved, a further 40% when work starts on site or in the workshop, and the balance at switch-on or dispatch.",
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
  photo: PhotoData;
  line: string;
  lead: string;
  specimen: [string, string][];
  notes: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "heritage-rewiring", no: "I", name: "Heritage rewiring", from: "₹2.8 L for a typical villa", photo: p.s.pipes,
    line: "Surface-run conduit in brass and copper, ceramic roses and cloth flex.",
    lead: "Goa's Portuguese-era houses have laterite walls and lime plaster that crack when you chase them. We rewire on the surface instead, in polished brass or copper conduit set out like joinery, with modern low-smoke copper inside, so the house is safe and the walls stay untouched.",
    specimen: [["Conduit", "Solid brass or copper, 16 mm"], ["Cable", "Low-smoke, zero-halogen copper"], ["Fixings", "Hand-cut brass saddles"], ["Testing", "Every circuit certified"]],
    notes: ["No chasing of original walls", "Routes drawn and agreed before work", "Old fittings restored and re-used where safe", "Earthing and RCD protection to modern standards"],
    steps: [["The visit", "We walk the house, noting every wall, ceiling and original fitting."], ["The drawing", "Conduit routes hand-drawn on the house plan for your approval."], ["The work", "Conduit set out and fixed by the same two craftsmen throughout."], ["The switch-on", "Every circuit tested and certified, then the first lamp lit together."]],
    faq: [["Is surface wiring safe?", "Yes. The conductors inside are modern and fully protected; the conduit simply runs on the wall instead of inside it."], ["Can you keep my old switches?", "Often. We restore old switch plates and fit new mechanisms behind them."]],
  },
  {
    slug: "bespoke-lighting", no: "II", name: "Bespoke lighting", from: "₹18,000 per fixture", photo: p.s.lights,
    line: "Pendants and sconces turned from reclaimed teak, spun copper and blown glass.",
    lead: "Every fixture is drawn for its room and made in our Fontainhas workshop: teak from old Goan doors, copper spun by hand on the lathe, glass blown to our profiles. Each one is wired with cloth flex and signed underneath.",
    specimen: [["Woods", "Reclaimed teak and jackfruit"], ["Metals", "Spun copper, solid brass"], ["Glass", "Hand-blown, clear or opal"], ["Lead time", "6–10 weeks"]],
    notes: ["Drawn to the room's proportions", "Warm-dim LED or filament options", "Signed and numbered", "Shipped across India, crated"],
    steps: [["The brief", "Room, ceiling height and how the light should feel."], ["The sketch", "Pencil drawings and material samples sent to you."], ["The making", "Turned, spun and assembled in the workshop."], ["The hanging", "Installed by us in Goa, or crated with instructions elsewhere."]],
    faq: [["Can you ship outside Goa?", "Yes, crated, anywhere in India. A local electrician can install it with our instructions."], ["Can I see pieces first?", "Visit the studio in Fontainhas; most of our designs hang there."]],
  },
  {
    slug: "thoughtful-panels", no: "III", name: "Thoughtful panels", from: "₹42,000", photo: p.s.panel,
    line: "Neatly dressed distribution boards with hand-lettered circuit charts.",
    lead: "A distribution board is the one part of the house everyone opens in a panic. Ours are dressed like the inside of a watch: cables combed and laced, every breaker labelled, and a hand-lettered circuit chart framed inside the door.",
    specimen: [["Protection", "RCBO per circuit"], ["Dressing", "Combed and laced cables"], ["Chart", "Hand-lettered, framed"], ["Enclosure", "Teak or painted steel cabinet"]],
    notes: ["Clear, permanent labelling", "Room for future circuits", "Surge protection for monsoon storms", "Optional teak cabinet door"],
    steps: [["Survey", "Every circuit traced and loads measured."], ["Design", "Board layout and circuit chart drawn."], ["Build", "Board assembled and dressed, then changed over in one shutdown."], ["Letter", "Circuit chart hand-lettered and framed in the door."]],
    faq: [["Is this only for old houses?", "No, we build panels for new homes too. Anyone opening it later will thank you."], ["How long is the power off?", "Usually half a day for the changeover."]],
  },
  {
    slug: "lighting-design", no: "IV", name: "Lighting design", from: "₹65,000 per house", photo: p.gallery[4],
    line: "Warm-dim schemes that follow the Goan sun, from verandah to bedroom.",
    lead: "Good light in a Goan house changes through the day: bright and cool on the verandah at noon, amber and low by evening. We draw a lighting plan room by room, specify warm-dim sources and fixtures, and wire scenes so the house glows the way it should after sunset.",
    specimen: [["Colour", "Warm-dim 3000 K to 1800 K"], ["Rendering", "CRI 95 and above"], ["Control", "Simple brass switches or scenes"], ["Drawing", "Hand-annotated lighting plan"]],
    notes: ["A plan for every room", "Fixtures from our workshop or elsewhere", "Night-time aiming visit", "Works for new builds and restorations"],
    steps: [["Listen", "How you use each room, morning to night."], ["Draw", "A hand-annotated lighting and circuit plan."], ["Specify", "Fixtures and lamps chosen and sampled."], ["Aim", "Fixtures aimed and dimmed at night, with you."]],
    faq: [["What is warm-dim?", "Lamps that get warmer in colour as they dim, like a filament bulb or candlelight."], ["Do you work with architects?", "Often. We join early so the lighting is planned with the ceilings."]],
  },
  {
    slug: "lamp-restoration", no: "V", name: "Lamp restoration", from: "₹3,500 per lamp", photo: p.gallery[1],
    line: "Old lamps and chandeliers rewired, re-plated and made safe again.",
    lead: "Many Goan homes have a grandmother's chandelier or a brass table lamp that hasn't been switched on in years. We dismantle, clean and rewire them with cloth flex and new lampholders, re-plate where needed, and hand them back safe and working.",
    specimen: [["Wiring", "Cloth-braided flex"], ["Lampholders", "Porcelain or brass"], ["Finish", "Cleaned, re-lacquered or re-plated"], ["Lead time", "2–4 weeks"]],
    notes: ["Every part catalogued and photographed", "Original parts kept wherever possible", "Safety tested before return", "Collection in Goa, courier elsewhere"],
    steps: [["Assess", "Condition noted and photographed; quote sent."], ["Dismantle", "Every part catalogued and cleaned."], ["Rewire", "New flex, lampholders and earth where needed."], ["Return", "Tested, packed and returned or hung."]],
    faq: [["Can you restore crystal chandeliers?", "Yes, including cleaning and re-stringing the drops."], ["Will it lose its character?", "No. We keep original parts and patina unless you ask otherwise."]],
  },
];

export const materials: [string, string, string][] = [
  ["Switches", "Solid brass toggles, hand-finished in antique, satin or polished.", "#b8893b"],
  ["Flex", "Cloth-braided twisted flex in linen, rust or graphite.", "#a5532a"],
  ["Fittings", "Porcelain ceiling roses and bakelite-style lampholders.", "#ece6da"],
  ["Cable", "Low-smoke, zero-halogen copper throughout, sized generously.", "#c46b3c"],
];

export const journal: [string, string, string][] = [
  ["Restoration", "Rewiring a 140-year-old Portuguese villa without chasing a single wall", "12 min read"],
  ["Workshop", "Why we still spin copper shades by hand", "6 min read"],
  ["Field notes", "The case for warm-dim: lighting that follows the sun", "8 min read"],
];

export const team = [
  { n: "Anselm D'Souza", r: "Founder & master electrician" },
  { n: "Rohan Naik", r: "Workshop: turning & spinning" },
  { n: "Francis Fernandes", r: "Site craftsman, heritage rewiring" },
];

export const faq: Record<string, [string, string][]> = {
  "Commissions": [
    ["Where do you work?", "Across Goa for wiring and lighting design. Bespoke fixtures and restored lamps ship anywhere in India."],
    ["How long is the wait?", "We take a limited number of houses each season. Wiring commissions usually start within 6–10 weeks of the drawing being approved."],
  ],
  "Heritage houses": [
    ["Will you damage old walls?", "No. We run conduit on the surface, so original plaster and laterite are left untouched."],
    ["Is old wiring always replaced?", "Unsafe wiring is. Original switches, roses and lamps are restored and re-used wherever they can be made safe."],
  ],
  "Fixtures": [
    ["Can I commission a one-off piece?", "Yes. Write to us with the room and a photograph, and we'll send sketches."],
    ["Do your fixtures work with ordinary bulbs?", "Yes, they take standard lampholders. We recommend warm-dim LED lamps."],
  ],
};
