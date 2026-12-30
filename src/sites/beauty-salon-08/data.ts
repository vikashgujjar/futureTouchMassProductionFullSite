import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Nail Society: the business behind the website. Shared facts with its landing page, kept here so the website never
   depends on the landing page's code. */

export const p = getPhotos("beauty-salon-08");
export const to = sitePaths("beauty-salon-08");

export const info: SiteInfo = {
  business: "Nail Society",
  legalName: "Nail Society Studio LLP",
  industry: "beauty-salons",
  address: "80 Feet Road, 6th Block, Koramangala, Bengaluru 560095",
  city: "Bengaluru",
  phone: "+91 90081 23456",
  email: "sets@nailsociety.in",
  hours: [["Monday – Wednesday", "11 am – 8 pm"], ["Thursday", "11 am – 10 pm"], ["Friday – Sunday", "10 am – 9 pm"]],
  updated: "1 December 2026",
  deposit: "Hand-painted art sets are held with a ₹500 deposit, deducted from your bill. Nail Club memberships run for a minimum of 3 months.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const swatches = [
  { slug: "classic-gel-mani", name: "Classic Gel Mani", price: "₹899", time: "45 min", color: "#ffb4a2" },
  { slug: "gel-extensions", name: "Gel Extensions", price: "₹1,899", time: "90 min", color: "#2747d8" },
  { slug: "french-revival", name: "French Revival", price: "₹1,199", time: "60 min", color: "#f7ede2" },
  { slug: "chrome-aura", name: "Chrome & Aura", price: "₹1,499", time: "75 min", color: "#c0c7d6" },
  { slug: "hand-painted-art", name: "Hand-painted Art", price: "₹2,299", time: "120 min", color: "#ffd166" },
  { slug: "spa-pedicure", name: "Spa Pedicure", price: "₹1,099", time: "50 min", color: "#06d6a0" },
];

type NailSet = {
  photo: PhotoData;
  weeks: number;
  shapes: string[];
  blurb: string;
  steps: string[];
  includes: string[];
  care: string[];
  faq: [string, string][];
};

export const sets: Record<string, NailSet> = {
  "classic-gel-mani": {
    photo: p.s.nails, weeks: 3, shapes: ["Almond", "Square", "Oval"],
    blurb: "One flawless colour on your natural nails, cured under LED for a glassy finish that lasts three weeks without chipping.",
    steps: ["Waterless prep: shape, cuticle care, light buff", "Bonder and gel base, cured", "Two coats of colour, cured", "Glossy top coat, cuticle oil, hand massage"],
    includes: ["Shape & cuticle care", "Gel colour from 120 shades", "Top coat", "Hand massage"],
    care: ["Cuticle oil every night", "Gloves for cleaning", "Book removal; don't peel"],
    faq: [["How many colours can I choose from?", "Around 120 gel shades, swatched on a wheel so you can see them on your skin tone."], ["Is removal included?", "Removal of our own gel is free with your next set; otherwise ₹299."]],
  },
  "gel-extensions": {
    photo: p.gallery[0], weeks: 4, shapes: ["Almond", "Coffin", "Stiletto", "Square"],
    blurb: "Length and shape built with soft gel tips or structured gel, light enough to feel natural and strong enough for long art.",
    steps: ["Prep and dehydrate the natural nail", "Soft gel tips sized and applied", "Apex built with structured gel for strength", "Shaped, coloured and sealed"],
    includes: ["Prep & cuticle care", "Soft gel tips or sculpted gel", "Shaping to your choice", "Gel colour", "Hand massage"],
    care: ["Infill every 3–4 weeks", "Don't use them as tools", "Oil the cuticles daily"],
    faq: [["Will extensions damage my nails?", "Not when they're applied and removed properly. We never drill the natural nail."], ["How long can I go?", "Anything from short to extra-long; we'll advise on what suits your lifestyle."]],
  },
  "french-revival": {
    photo: p.gallery[1], weeks: 3, shapes: ["Almond", "Square", "Oval"],
    blurb: "The French manicure, redone: micro tips, coloured smiles, double lines or a milky base with a crisp white edge.",
    steps: ["Prep and shape", "Milky or nude base, cured", "Smile line painted freehand", "Top coat and oil"],
    includes: ["Prep & cuticle care", "Sheer base colour", "Freehand French tips", "Top coat"],
    care: ["Cuticle oil nightly", "Avoid harsh cleaners", "Refresh at 3 weeks"],
    faq: [["Can I have coloured tips?", "Yes. Any shade, or a different colour on every nail."], ["Does it work on short nails?", "Beautifully. A micro French is made for short nails."]],
  },
  "chrome-aura": {
    photo: p.gallery[2], weeks: 3, shapes: ["Almond", "Coffin", "Square"],
    blurb: "Mirror chrome, pearl glaze or a soft airbrushed aura that glows from the centre of each nail.",
    steps: ["Prep and gel base", "Colour or aura airbrushed in", "Chrome or pearl powder buffed on", "No-wipe top coat"],
    includes: ["Prep & cuticle care", "Gel base", "Aura airbrush or chrome powder", "Top coat"],
    care: ["Avoid acetone at home", "Cuticle oil daily", "Book removal with us"],
    faq: [["Can you mix chrome and aura?", "Yes. An aura with a chrome glaze is one of our most requested sets."], ["Does chrome chip faster?", "No, it's sealed under the same gel top coat."]],
  },
  "hand-painted-art": {
    photo: p.gallery[3], weeks: 3, shapes: ["Almond", "Coffin", "Square", "Stiletto"],
    blurb: "Miniature paintings, one nail at a time: florals, portraits, abstract lines or your own reference, painted freehand by our art team.",
    steps: ["Inspiration chat and sketch", "Prep and base colour", "Freehand painting nail by nail", "Gems or foils if you want them, then sealed"],
    includes: ["Free inspiration session", "Prep & cuticle care", "Freehand art on all nails", "Gems or foils (up to 10)", "Top coat"],
    care: ["Avoid very hot water for 24 hours", "Cuticle oil daily", "Gloves for chores"],
    faq: [["Can I bring my own design?", "Please do. Send it on WhatsApp when you book so we can time the set."], ["Why is there a deposit?", "Art sets take two hours of an artist's day, so we hold the slot with ₹500, deducted from your bill."]],
  },
  "spa-pedicure": {
    photo: p.gallery[4], weeks: 4, shapes: ["Square", "Round"],
    blurb: "A waterless pedicure with a sugar scrub, callus care and a long foot massage, finished with gel or classic polish.",
    steps: ["Warm towel wrap and nail shaping", "Cuticle and callus care", "Sugar scrub and 15-minute massage", "Gel or classic polish"],
    includes: ["Nail shaping", "Cuticle & callus care", "Sugar scrub", "Foot massage", "Gel or classic polish"],
    care: ["Open shoes for an hour if classic polish", "Moisturise heels nightly", "Book every 4–6 weeks"],
    faq: [["Why waterless?", "No shared foot bath means better hygiene and softer, longer-lasting polish."], ["Can I add nail art?", "Yes, on the big toes or all ten."]],
  },
};

export const services = swatches.map((s) => ({ ...s, ...sets[s.slug] }));
export type Service = (typeof services)[number];

export const artists = [
  ["Ira Menon", "Founder · art lead", "#ff6b3d", "Florals & portraits"],
  ["Tanya Pillai", "Structure specialist", "#2747d8", "Extensions & apex"],
  ["Diya Shetty", "Chrome & aura", "#ffd166", "Airbrush & glaze"],
];

export const clean = ["Hands washed, tools unsealed in front of you", "Metal tools autoclaved at 134 °C", "Files and buffers: single use, yours to keep", "No soaking bowls, no shared water", "Stations wiped with hospital-grade disinfectant", "Ventilation that changes the air every 10 minutes"];
export const extras = [["Gems (per nail)", "₹49"], ["Foil or sticker art (per nail)", "₹79"], ["Gel removal", "₹299"], ["Single nail repair", "₹149"], ["Paraffin hand dip", "₹399"], ["Cuticle-only tidy", "₹249"]];

export const radius: Record<string, string> = {
  Almond: "999px 999px 12px 12px",
  Square: "6px 6px 12px 12px",
  Coffin: "30% 30% 12px 12px",
  Stiletto: "50% 50% 12px 12px / 90% 90% 12px 12px",
  Oval: "60% 60% 12px 12px",
  Round: "40% 40% 12px 12px",
};

export const faq: Record<string, [string, string][]> = {
  Booking: [
    ["How do I book?", "With the form on this site, on WhatsApp or by phone. Art sets need a ₹500 deposit."],
    ["Can I cancel?", "Free up to 24 hours before. Later cancellations are charged 50%; art deposits are kept."],
    ["Do you take walk-ins?", "On weekdays, often. Weekends are usually booked out, so book ahead."],
  ],
  Sets: [
    ["How long do gel nails last?", "Three to four weeks, depending on the set and how you care for them."],
    ["Will gel damage my nails?", "Not with proper prep and removal. We never drill the natural nail."],
    ["Can I bring inspiration?", "Please do. Inspiration chats are free with every set."],
  ],
  Hygiene: [
    ["How do you clean your tools?", "Metal tools are autoclaved and sealed per guest. Files and buffers are single use."],
    ["Why are manicures waterless?", "No shared bowls means better hygiene, and polish lasts longer on dry nails."],
  ],
  Club: [
    ["How does Nail Club work?", "A monthly plan with sets included. Minimum 3 months, then cancel any time."],
    ["Do unused sessions roll over?", "Once, to the following month."],
  ],
};

export const plans = [
  { n: "Mini", pr: "₹1,499", f: ["1 gel manicure", "Free cuticle care", "10% off nail art"], c: "#f3c5b5" },
  { n: "Classic", pr: "₹2,699", f: ["2 gel sets (hands or feet)", "1 simple art upgrade", "Priority weekend slots"], c: "#2747d8" },
  { n: "Icon", pr: "₹4,499", f: ["Unlimited refills", "Monthly custom art", "Bring-a-friend pass"], c: "#c8102e" },
];

export const reviews = [
  { q: "Asked for a chrome aura with a pearl glaze and walked out with exactly the picture in my head. Three weeks, zero chips.", n: "Meghna R.", s: "Chrome & Aura" },
  { q: "Ira painted tiny marigolds on every nail for my sister's haldi. People kept stopping me to ask who did them.", n: "Sanya D.", s: "Hand-painted Art" },
  { q: "The only studio where I've watched them open a sealed tool pouch. That's why I keep coming back.", n: "Kavya N.", s: "Classic Gel Mani" },
];
