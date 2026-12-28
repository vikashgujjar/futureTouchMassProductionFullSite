import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Rang Mahal Textiles: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-10");
export const to = sitePaths("boutique-10");

export const info: SiteInfo = {
  business: "Rang Mahal Textiles",
  legalName: "Rang Mahal Textiles",
  industry: "boutiques",
  address: "Manek Chowk, Old City, Ahmedabad 380001",
  city: "Ahmedabad",
  phone: "+91 79 2214 3958",
  email: "trade@rangmahaltextiles.in",
  hours: [["Mon – Sat", "10 am – 8 pm"], ["Sunday", "Closed"], ["Trade desk", "Replies within one working day"]],
  updated: "1 December 2026",
  deposit: "Cloth by the metre and ready sarees are paid in full. Custom colourways take a 50% advance before dyeing, with the balance before dispatch.",
};

export const links = [
  { label: "Weaves & services", href: to.services, key: "services" },
  { label: "Since 1958", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Trade desk", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  tag: string;
  pattern: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

/** CSS backgrounds that stand in for each cloth on bolts and swatches. */
export const cloth = {
  ikat: "repeating-linear-gradient(90deg,#1f3b6e 0 10px,#e3a21a 10px 14px,#1f3b6e 14px 24px,#fbf3e4 24px 28px)",
  ajrakh: "radial-gradient(circle,#fbf3e4 0 3px,transparent 4px) 0 0/16px 16px,#7a1f1f",
  bandhani: "radial-gradient(circle,#fff6d6 0 2px,transparent 3px) 0 0/10px 10px,#b8322a",
  khadi: "repeating-linear-gradient(0deg,#0000 0 2px,#00000014 2px 3px),repeating-linear-gradient(90deg,#0000 0 2px,#00000010 2px 3px),#e9dcc0",
  patola: "repeating-conic-gradient(from 45deg,#2f6b4f 0 25%,#e3a21a 0 50%) 0 0/22px 22px",
  saree: "repeating-linear-gradient(0deg,#b8322a 0 18px,#e3a21a 18px 22px,#4b1d7a 22px 40px)",
} as const;

export const services: Service[] = [
  {
    slug: "weaves-by-the-metre",
    name: "Weaves by the metre",
    tag: "4,000+ bolts",
    pattern: cloth.ikat,
    photo: p.gallery[4],
    line: "Ikat, ajrakh, bandhani, khadi and patola, cut to the length you need.",
    lead: "Over 4,000 bolts of handloom, bought straight from the looms of Gujarat, Telangana and Andhra: Pochampally ikat, Kutch ajrakh, Jamnagar bandhani, Ponduru khadi and Rajkot patola. Cut from one metre, measured on the brass rule at our counter.",
    facts: [["Minimum cut", "1 metre"], ["Ikat", "₹680/m"], ["Ajrakh", "₹540/m"], ["Bandhani", "₹420/m"]],
    faq: [
      ["Can I buy less than a metre?", "Our minimum cut is one metre; remnants under a metre are sold by weight at the counter."],
      ["Do you ship cloth?", "Yes, across India in 3–6 working days, folded in cotton bags."],
    ],
  },
  {
    slug: "ready-sarees",
    name: "Ready sarees",
    tag: "All regions",
    pattern: cloth.saree,
    photo: p.s.ethnic,
    line: "Handloom sarees from every cluster we buy from, ready to wear.",
    lead: "Finished sarees from every weaving cluster we work with, from everyday khadi and bandhani to ikat and patola for weddings. Each one carries a tag naming its village, its weaver and the days it took on the loom.",
    facts: [["From", "₹2,900"], ["Blouse piece", "Included"], ["Fall & pico", "Done free in 2 days"], ["Tag", "Village & weaver"]],
    faq: [
      ["Can I return a saree?", "Yes, unworn with its tag, within 7 days. Sarees with fall and pico done can't be returned."],
      ["Do you stitch blouses?", "We don't, but we'll recommend tailors in the Old City."],
    ],
  },
  {
    slug: "trade-and-bulk",
    name: "Trade & bulk orders",
    tag: "From 50 m",
    pattern: cloth.ajrakh,
    photo: p.hero,
    line: "Trade pricing for boutiques, designers and interior studios.",
    lead: "For boutiques, designers and interior studios. Mix weaves within one order; the discount applies to the total metres. In-stock weaves ship in five days, and our trade desk keeps your batch numbers on file for repeat orders.",
    facts: [["50–199 m", "12% off"], ["200–499 m", "20% off"], ["500 m +", "Quoted per order"], ["Dispatch", "5 days, in stock"]],
    faq: [
      ["Can I mix weaves?", "Yes, the discount applies to the total metres across weaves."],
      ["Will colours match between batches?", "Natural dyes vary slightly. Order everything you need in one batch for a perfect match."],
    ],
  },
  {
    slug: "custom-colourways",
    name: "Custom colourways",
    tag: "From 200 m",
    pattern: cloth.patola,
    photo: p.gallery[5],
    line: "Your own colours, dyed and woven by our clusters.",
    lead: "From 200 metres, our weaving clusters will dye and weave a weave in your own colours. We send a strike-off sample first; once you approve it, it's four to six weeks on the loom.",
    facts: [["Minimum", "200 metres"], ["Strike-off", "Sample first"], ["Loom time", "4–6 weeks"], ["Advance", "50% before dyeing"]],
    faq: [
      ["Can I match a Pantone colour?", "We match as closely as natural dyes allow, and show you a strike-off before weaving."],
      ["Can I cancel?", "Before dyeing starts, yes, with a full refund of the advance. After that, the cloth is woven for you."],
    ],
  },
  {
    slug: "swatch-books",
    name: "Swatch books",
    tag: "48-hour courier",
    pattern: cloth.bandhani,
    photo: p.gallery[1],
    line: "Up to 12 weaves on a card, couriered in 48 hours.",
    lead: "Choose up to 12 weaves and we'll courier a swatch card within 48 hours. It costs ₹600, refunded on your first bulk order.",
    facts: [["Weaves", "Up to 12"], ["Cost", "₹600"], ["Refund", "On first bulk order"], ["Courier", "Within 48 hours"]],
    faq: [
      ["Can I order swatches first?", "Yes. A swatch card of up to 12 weaves costs ₹600, refunded on your first bulk order."],
      ["Do you courier abroad?", "Yes, at cost; tell the trade desk where it's going."],
    ],
  },
];

export const bolts: [string, string, string, string][] = [
  ["Ikat", "Pochampally, Telangana", "₹680/m", cloth.ikat],
  ["Ajrakh", "Kutch, Gujarat", "₹540/m", cloth.ajrakh],
  ["Bandhani", "Jamnagar, Gujarat", "₹420/m", cloth.bandhani],
  ["Khadi", "Ponduru, Andhra", "₹380/m", cloth.khadi],
  ["Patola", "Rajkot, Gujarat", "₹2,400/m", cloth.patola],
  ["Ready sarees", "All regions", "from ₹2,900", cloth.saree],
];

export const clusters = ["Kutch", "Jamnagar", "Rajkot", "Pochampally", "Ponduru"];

export const process: [string, string][] = [
  ["Spin", "Cotton and silk yarn hand-spun on the charkha."],
  ["Dye", "Natural dyes: indigo, madder, turmeric and pomegranate."],
  ["Weave", "Pit looms in Kutch, Rajkot and Pochampally."],
  ["Finish", "Washed, sun-dried and checked metre by metre."],
];

export const faq: Record<string, [string, string][]> = {
  "Buying cloth": [
    ["What's the minimum cut?", "One metre, measured on the brass rule at the counter."],
    ["Are your weaves handloom?", "Every bolt. We don't stock power-loom copies, and every tag names its village."],
    ["Can I return cloth?", "Cut cloth can't be returned unless it's faulty. Ready sarees can be returned unworn within 7 days."],
  ],
  "Trade & bulk": [
    ["What are your trade prices?", "12% off from 50 metres, 20% off from 200, and quoted per order from 500. Mixed weaves count together."],
    ["How long does a bulk order take?", "In-stock weaves ship in 5 days. Custom colours take 4–6 weeks on the loom."],
    ["Can I order swatches first?", "Yes. A swatch card of up to 12 weaves costs ₹600, refunded on your first bulk order."],
  ],
  "Visiting Manek Chowk": [
    ["Where are you?", "In Manek Chowk in the Old City, Ahmedabad. Parking is easiest at the market's edge."],
    ["When are you open?", "Monday to Saturday, 10 am to 8 pm. Closed on Sundays."],
  ],
};
