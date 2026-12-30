import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Kala Accessories: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-07");
export const to = sitePaths("boutique-07");

export const info: SiteInfo = {
  business: "Kala Accessories",
  legalName: "Kala Accessories",
  industry: "boutiques",
  address: "22 Park Street, Kolkata 700016",
  city: "Kolkata",
  phone: "+91 33 4011 2233",
  email: "viewing@kalaaccessories.in",
  hours: [["Mon – Sat", "11 am – 8 pm"], ["Sunday", "12 – 6 pm"], ["Private viewings", "By appointment, any day"]],
  updated: "1 December 2026",
  deposit: "Ready pieces are paid in full at purchase. Custom and engraved pieces take a 50% advance, with the balance on collection.",
};

export const links = [
  { label: "Jewellery & services", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  tray: string;
  photo: PhotoData;
  line: string;
  lead: string;
  pieces: [string, string, PhotoData][];
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "engagement-and-bridal",
    name: "Engagement & bridal",
    tray: "Tray I",
    photo: p.gallery[3],
    line: "Solitaires, bands and bridal sets, sized after the proposal for free.",
    lead: "Solitaires, eternity bands, polki and temple sets for the wedding itself. We'll sit with you under the loupe and explain exactly what you're buying, cut, clarity, carat and karat, and resize the ring free after the proposal.",
    pieces: [["Ruby solitaire ring", "₹1,12,000", p.gallery[3]], ["Sapphire drops", "₹68,500", p.gallery[5]]],
    facts: [["Diamonds over 0.3 ct", "Lab-certified"], ["Gold", "18K & 22K, hallmarked"], ["Resizing", "Free within 60 days"], ["Engraving", "Your date, inside the band"]],
    faq: [
      ["Can I propose with a ring and size it later?", "Yes. Resizing is free within 60 days of purchase."],
      ["Do you make custom pieces?", "Yes, from a sketch or an heirloom stone. Allow four to six weeks."],
    ],
  },
  {
    slug: "everyday-gold",
    name: "Everyday gold",
    tray: "Tray II",
    photo: p.gallery[2],
    line: "Studs, hoops, chains and tennis bracelets for every day.",
    lead: "Pieces you won't take off: hoops, studs, fine chains and tennis bracelets in 18K and 22K gold, light enough for every day and hallmarked for purity. Every gold piece can be exchanged for life at the current gold rate.",
    pieces: [["Gold hoop trio", "₹42,000", p.gallery[2]], ["Sapphire drops", "₹68,500", p.gallery[5]]],
    facts: [["Karat", "18K (750) & 22K (916)"], ["Hallmark", "Purity & unique ID"], ["Exchange", "For life, at today's gold rate"], ["Buy-back", "80% of value"]],
    faq: [
      ["Can I wear 22K every day?", "Yes, though 18K is harder and keeps its shape better in thin chains and settings."],
      ["What does buy-back mean?", "We'll buy back any Kala gold piece at 80% of its value at the day's gold rate."],
    ],
  },
  {
    slug: "handbags",
    name: "Hand-stitched leather",
    tray: "Tray III",
    photo: p.gallery[1],
    line: "Chain bags, doctor bags and clutches, stitched by hand.",
    lead: "A small shelf of leather bags, hand-stitched from vegetable-tanned leather, with gold-tone hardware chosen to sit beside our jewellery. Each bag is numbered and comes with a dust bag.",
    pieces: [["Quilted chain bag", "₹34,000", p.gallery[1]], ["Tan doctor bag", "₹28,500", p.gallery[4]], ["Gold-clasp clutch", "₹19,800", p.s.accessories]],
    facts: [["Leather", "Vegetable-tanned"], ["Stitching", "By hand"], ["Hardware", "Gold-tone brass"], ["Care", "Free conditioning, yearly"]],
    faq: [
      ["Can I return a bag?", "Yes, unused and with its tags, within 7 days of purchase."],
      ["Will the leather darken?", "Vegetable-tanned leather deepens in colour with use. That's part of its charm."],
    ],
  },
  {
    slug: "gifting",
    name: "Gifting",
    tray: "Tray IV",
    photo: p.s.jewelry,
    line: "Engagements, anniversaries, for her and for him, in our emerald box.",
    lead: "Tell us who it's for and roughly what you'd like to spend; we'll lay out a tray before you arrive. Every gift goes home in our emerald box with a handwritten card, and can be exchanged within 7 days.",
    pieces: [["Gold-clasp clutch", "₹19,800", p.s.accessories], ["Gold hoop trio", "₹42,000", p.gallery[2]]],
    facts: [["Box", "Emerald, with a handwritten card"], ["Engraving", "Free on rings & pendants"], ["Exchange", "Within 7 days"], ["Delivery", "Across Kolkata, same day"]],
    faq: [
      ["Can the recipient exchange it?", "Yes, within 7 days, unworn, with the gift receipt."],
      ["Do you deliver?", "Same day within Kolkata, insured; elsewhere in India in 3–5 working days."],
    ],
  },
  {
    slug: "care-and-resizing",
    name: "Care, resizing & buy-back",
    tray: "Tray V",
    photo: p.tall,
    line: "Free yearly clean and prong check, resizing, and buy-back at 80%.",
    lead: "Bring your pieces back once a year: our bench jeweller cleans them, checks every prong and clasp, and tells you if anything needs attention. Cleaning is free for life on Kala pieces; resizing and repairs are quoted on the spot.",
    pieces: [],
    facts: [["Cleaning", "Free for life"], ["Prong check", "Every visit"], ["Resizing", "Free within 60 days"], ["Buy-back", "80% of value"]],
    faq: [
      ["Do you repair jewellery from other jewellers?", "Yes, cleaning and simple repairs, quoted before we start."],
      ["How long does resizing take?", "Usually three to five days."],
    ],
  },
];

export const care: [string, string][] = [
  ["Last on, first off", "Put jewellery on after perfume and lotion, and take it off before bed."],
  ["Store apart", "Keep each piece in its own pouch so stones don't scratch gold."],
  ["Annual check", "Bring pieces in once a year for a free clean and prong check."],
];

export const promises: [string, string][] = [["916 & 750", "hallmarked gold"], ["0.3 ct+", "diamonds lab-certified"], ["For life", "free cleaning"], ["80%", "buy-back value"]];

export const people: [string, string, PhotoData][] = [
  ["Sharmila Sen", "Founder · buys every stone", p.team[1]],
  ["Moumita Das", "Bench jeweller", p.tall],
];

export const faq: Record<string, [string, string][]> = {
  "Gold & stones": [
    ["Is your gold hallmarked?", "Every gold piece carries a hallmark showing its purity and a unique ID."],
    ["Do diamonds come certified?", "Diamonds over 0.3 carat come with an independent lab certificate."],
    ["What's the difference between 18K and 22K?", "22K is 91.6% gold, richer in colour and softer; 18K is 75% gold, harder and better for fine settings."],
  ],
  "Exchange & returns": [
    ["Can I exchange or resize?", "Free resizing within 60 days, and lifetime exchange at the current gold rate."],
    ["Can I return a piece?", "Ready pieces, unworn and with tags, within 7 days. Custom and engraved pieces can't be returned."],
    ["Do you buy back?", "Yes, Kala gold at 80% of its value at the day's rate."],
  ],
  "Viewings & delivery": [
    ["What is a private viewing?", "A one-to-one hour in our salon with a tray laid out for you, with champagne or chai. It's free."],
    ["Do you deliver?", "Same day within Kolkata, insured; elsewhere in India in 3–5 working days."],
  ],
};
