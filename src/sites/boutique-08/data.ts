import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Petite Pastel: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-08");
export const to = sitePaths("boutique-08");

export const info: SiteInfo = {
  business: "Petite Pastel",
  legalName: "Petite Pastel Kidswear",
  industry: "boutiques",
  address: "Shop 6, Ground floor, Velachery Main Road, Velachery, Chennai 600042",
  city: "Chennai",
  phone: "+91 44 4222 3344",
  email: "hello@petitepastel.in",
  hours: [["Every day", "10:30 am – 9 pm"], ["Quiet hour (no music)", "Weekdays, 10:30 – 11:30 am"], ["Play-and-shop visits", "Bookable any day"]],
  updated: "1 December 2026",
  deposit: "Orders are paid in full at checkout or at the till. Play-and-shop visits are free and need no deposit.",
};

export const links = [
  { label: "Shop by age", href: to.services, key: "services" },
  { label: "Our cotton", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Visit us", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  age: string;
  color: string;
  deep: string;
  photo: PhotoData;
  line: string;
  lead: string;
  items: string[];
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "newborn",
    name: "Newborn & baby",
    age: "0–12 months",
    color: "#ffd6e0",
    deep: "#e0577f",
    photo: p.gallery[2],
    line: "Onesies, swaddles and sleep suits with snaps that line up at 3 a.m.",
    lead: "The softest things we make: onesies, swaddles, caps, booties and sleep suits in organic cotton, with tag-free necklines and nickel-free snaps that actually line up in the dark.",
    items: ["Onesies", "Swaddles", "Sleep suits", "Caps & booties"],
    facts: [["Sizes", "0–6 m · 6–12 m"], ["Snaps", "Nickel-free"], ["Necklines", "Tag-free"], ["Cotton", "Organic"]],
    faq: [
      ["How many onesies does a newborn need?", "Seven to ten in the first size; they change often."],
      ["Should I wash before first wear?", "Yes, once, cold, with a mild baby detergent."],
    ],
  },
  {
    slug: "toddlers",
    name: "Toddlers",
    age: "1–3 years",
    color: "#cdeefe",
    deep: "#2f8fc9",
    photo: p.gallery[5],
    line: "Dungarees, rompers and play sets with knees made for crawling.",
    lead: "Dungarees, rompers and play sets cut for climbing, crawling and falling over: reinforced knees, easy nappy-change snaps, and prints our own kids picked.",
    items: ["Dungarees", "Rompers", "Play sets", "Everyday tees"],
    facts: [["Sizes", "1–2 y · 3–4 y"], ["Knees", "Reinforced"], ["Nappy changes", "Snap crotch"], ["Prints", "Picked by kids"]],
    faq: [
      ["Do dungarees grow with them?", "Yes, the straps have two button positions and the hems turn up."],
      ["Are the prints dyed safely?", "We use azo-free dyes throughout."],
    ],
  },
  {
    slug: "big-kids",
    name: "Big kids",
    age: "4–8 years",
    color: "#fff1b8",
    deep: "#c9971a",
    photo: p.gallery[3],
    line: "Jackets, dresses and everyday tees that survive the playground.",
    lead: "Clothes that keep up: fleece-lined jackets, twirly dresses, shorts with real pockets and tees that last a hundred playground afternoons and fifty washes.",
    items: ["Jackets", "Dresses", "Shorts", "Everyday tees"],
    facts: [["Sizes", "5–6 y · 7–8 y"], ["Pockets", "Real ones"], ["Washes", "Tested to 50"], ["Labels", "Printed, no scratch"]],
    faq: [
      ["My child is between sizes.", "Size up; they grow fast, and our sleeves roll."],
      ["Do you make school-friendly basics?", "Yes, plain tees and shorts in five colours."],
    ],
  },
  {
    slug: "gift-boxes",
    name: "Gift boxes",
    age: "Every age",
    color: "#d9f5d0",
    deep: "#4c9a45",
    photo: p.gallery[1],
    line: "Hello baby, first birthday and big sibling, wrapped with a bow.",
    lead: "Three boxes, ready to give: Hello, baby! for new arrivals, First birthday for the party, and Big sibling with matching tees for both kids. Each one is wrapped by hand with a ribbon and a card you write online.",
    items: ["Hello, baby! · ₹2,499", "First birthday · ₹3,299", "Big sibling · ₹2,899"],
    facts: [["From", "₹2,499"], ["Wrapping", "By hand, with a bow"], ["Card", "Written by you"], ["Exchange", "Sizes, free"]],
    faq: [
      ["Can the parents change the size?", "Yes, free, within 7 days, unworn with tags. We include a gift receipt."],
      ["Do you deliver across India?", "Yes, in 3–6 working days; same day within Chennai if ordered by 2 pm."],
    ],
  },
  {
    slug: "play-and-shop",
    name: "Play-and-shop visits",
    age: "Book a slot",
    color: "#e6dcff",
    deep: "#7a5cc9",
    photo: p.team[1],
    line: "A reading nook, a slide, and someone to help with sizes.",
    lead: "Our Velachery store has a reading nook and a slide. Yes, really. Book a slot and we'll keep the nook free, lay out sizes for your child's age, and let them pick their own prints while you try things on them.",
    items: ["Reading nook", "The slide", "Size help", "Feeding corner"],
    facts: [["Cost", "Free"], ["Length", "About 45 minutes"], ["Quiet hour", "Weekdays, 10:30 am"], ["Prams", "Step-free entrance"]],
    faq: [
      ["Do I need to book?", "No, but booking keeps the reading nook free for you."],
      ["Is there a feeding corner?", "Yes, with a chair, a curtain and a changing table."],
    ],
  },
];

export const pledge: [string, string][] = [
  ["Organic cotton", "#ffd6e0"],
  ["Azo-free dyes", "#fff1b8"],
  ["Nickel-free snaps", "#d9f5d0"],
  ["Tag-free necklines", "#cdeefe"],
  ["Free size exchanges", "#ffd6e0"],
  ["Made in Tiruppur", "#fff1b8"],
];

export const sizes: [string, string][] = [["0–6 m", "Up to 67 cm"], ["6–12 m", "67–76 cm"], ["1–2 y", "76–92 cm"], ["3–4 y", "92–104 cm"], ["5–6 y", "104–116 cm"], ["7–8 y", "116–128 cm"]];

export const words: [string, string][] = [
  ["The organic cotton rompers survived 50 washes and still look new. My daughter refuses to wear anything else.", "Sneha, mum of 2"],
  ["Their gift box arrived wrapped like a present from a fairy tale. The new parents loved it.", "Arjun, uncle"],
  ["Snap buttons that actually line up at 3 a.m. Thank you!", "Kavya, new mum"],
];

export const faq: Record<string, [string, string][]> = {
  "Sizes & fit": [
    ["How do I pick a size?", "Go by height, not age. Between sizes? Size up, they grow fast!"],
    ["Do your clothes shrink?", "Very little: our cotton is pre-washed. Wash cold and dry in shade."],
  ],
  "Cotton & safety": [
    ["What is your cotton?", "Organic cotton, knitted and stitched in Tiruppur, with azo-free dyes."],
    ["Are the snaps safe?", "They're nickel-free, and every snap is pull-tested before packing."],
  ],
  "Orders, exchanges & gifts": [
    ["Can I exchange a size?", "Yes, free, within 7 days of delivery, unworn with tags. Refunds work the same way."],
    ["How fast is delivery?", "3–6 working days across India; same day in Chennai if ordered by 2 pm."],
    ["Can I add a gift message?", "Yes. Every gift box comes wrapped with a ribbon and the card you write at checkout."],
  ],
};
