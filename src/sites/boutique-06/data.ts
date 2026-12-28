import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Monochrome Men: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-06");
export const to = sitePaths("boutique-06");

export const info: SiteInfo = {
  business: "Monochrome Men",
  legalName: "Monochrome Men Tailoring",
  industry: "boutiques",
  address: "4 Mereweather Road, Colaba, Mumbai 400001",
  city: "Mumbai",
  phone: "+91 22 2287 5500",
  email: "fittings@monochromemen.in",
  hours: [["Mon – Sat", "11 am – 8 pm"], ["Sunday", "Fittings by appointment"], ["Office & home visits", "Across Mumbai, on request"]],
  updated: "1 December 2026",
  deposit: "Made-to-measure orders take a 50% advance once the cloth is chosen, with the balance at the final fitting.",
};

export const links = [
  { label: "The wardrobe", href: to.services, key: "services" },
  { label: "The house", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Book a fitting", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  no: string;
  from: string;
  weeks: string;
  photo: PhotoData;
  line: string;
  lead: string;
  details: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "two-piece-suit",
    name: "Two-piece suit",
    no: "001",
    from: "from ₹48,000",
    weeks: "3–4 weeks",
    photo: p.s.menswear,
    line: "Single or double-breasted, cut from your own paper pattern.",
    lead: "Your suit starts as 28 measurements and a few notes on how you stand. We draft a paper pattern that is yours alone, cut the cloth by hand, baste it for the first fitting, and refine it at the second. Italian and English cloth, from 400+ swatches.",
    details: [["Measurements", "28 + posture notes"], ["Fittings", "Two"], ["Cloth", "Italian, English & Indian mills"], ["Ready in", "3–4 weeks"]],
    faq: [
      ["Half-canvas or full-canvas?", "Half-canvas as standard; full-canvas is available for an added charge we'll quote with the cloth."],
      ["Can I keep my pattern?", "Your pattern stays on file with us, so your next suit needs only one fitting."],
    ],
  },
  {
    slug: "bandhgala",
    name: "Bandhgala",
    no: "002",
    from: "from ₹38,000",
    weeks: "3–4 weeks",
    photo: p.gallery[4],
    line: "The closed-collar jacket, for weddings, dinners and diplomats.",
    lead: "A bandhgala lives or dies by its collar and shoulder. We shape both by hand and fit them twice, in wool, linen-wool, raw silk or velvet, with buttons in horn, metal or fabric.",
    details: [["Collar", "Shaped by hand"], ["Fittings", "Two"], ["Buttons", "Horn, metal or fabric"], ["Ready in", "3–4 weeks"]],
    faq: [
      ["Can I wear it without the trousers?", "Yes. Many clients pair theirs with churidar, jodhpurs or plain trousers."],
      ["Velvet in Mumbai?", "For winter evenings, yes. We'll suggest a lighter cloth for daytime."],
    ],
  },
  {
    slug: "shirts",
    name: "Shirts",
    no: "003",
    from: "from ₹6,500",
    weeks: "2 weeks",
    photo: p.gallery[2],
    line: "Collars, cuffs and a fit that doesn't billow at the waist.",
    lead: "A made-to-measure shirt pattern is drafted from your measurements; your first shirt is a trial we wear-test together, then the rest are cut to match. Cotton poplin, oxford, linen and twill.",
    details: [["Collars", "Eight styles"], ["First shirt", "Trial fit"], ["Monogram", "Included"], ["Ready in", "2 weeks"]],
    faq: [
      ["Is there a minimum order?", "No minimum, though most clients order three once the trial shirt fits."],
      ["Will it shrink?", "We pre-wash the cloth before cutting."],
    ],
  },
  {
    slug: "wedding-wardrobe",
    name: "Wedding wardrobe",
    no: "004",
    from: "quoted per wardrobe",
    weeks: "5–8 weeks",
    photo: p.gallery[1],
    line: "Sherwani, bandhgala, reception suit and shirts, planned as one.",
    lead: "For the groom, and often his father and brothers: we plan every function's outfit together so colours and cloths sit well side by side in photographs, then fit each piece twice. Begin at least two months before the wedding.",
    details: [["Begin", "8 weeks out"], ["Fittings", "Two per garment"], ["Family", "Coordinated"], ["Ready in", "5–8 weeks"]],
    faq: [
      ["How early should I start?", "Eight weeks before the first function is comfortable; five is the least we can promise."],
      ["Do you do sherwanis?", "Yes, cut on the same pattern as your bandhgala."],
    ],
  },
  {
    slug: "alterations",
    name: "Alterations",
    no: "005",
    from: "from ₹800",
    weeks: "3–7 days",
    photo: p.gallery[3],
    line: "Taking in, letting out and re-cutting suits you already love.",
    lead: "Our cutters alter suits and jackets from any maker: waist, sleeves, trouser hems and breaks, and the harder jobs, such as shortening a jacket or reshaping a shoulder. We'll tell you honestly when a piece isn't worth altering.",
    details: [["Sleeves & hems", "From ₹800"], ["Fitting", "One"], ["Any maker", "Yes"], ["Ready in", "3–7 days"]],
    faq: [
      ["Can you alter a shoulder?", "Sometimes. Bring it in; we'll look at the seam allowance before we promise anything."],
      ["Is alteration free on your own suits?", "One alteration is free within 30 days of delivery; after that we charge our usual rates."],
    ],
  },
];

export const collection: [string, string, PhotoData][] = [
  ["Two-piece suit", "from ₹48,000", p.s.menswear],
  ["Bandhgala", "from ₹38,000", p.gallery[4]],
  ["Overshirt & jacket", "from ₹18,500", p.gallery[2]],
  ["Dress shoes", "from ₹14,000", p.gallery[5]],
];

export const steps: [string, string][] = [
  ["Measure", "28 measurements and posture notes, at our store or your office."],
  ["Choose", "Cloth, lining, lapel, buttons, monogram. 400+ swatches."],
  ["Cut & baste", "Your own paper pattern, hand-cut and basted for the first fitting."],
  ["Final fit", "Second fitting, final pressing and delivery in 3–4 weeks."],
];

export const measures: [string, string][] = [
  ["Chest", "104"], ["Waist", "88"], ["Seat", "102"], ["Shoulder", "46.5"], ["Sleeve", "63"], ["Back length", "76"],
  ["Neck", "40"], ["Bicep", "33"], ["Cuff", "24"], ["Trouser outseam", "104"], ["Inseam", "80"], ["Thigh", "60"],
];

export const words: [string, string][] = [
  ["Three suits in, and they still remember I stand with one shoulder lower. That's what tailoring means.", "Karthik, Bengaluru"],
  ["My wedding bandhgala was finished in five weeks and fit perfectly at the last fitting.", "Nikhil, Mumbai"],
];

export const cutters: [string, string, PhotoData][] = [
  ["Kaizad Daruwala", "Second-generation tailor", p.team[0]],
  ["Imran Shaikh", "Head cutter", p.team[1]],
];

export const faq: Record<string, [string, string][]> = {
  "Fittings": [
    ["How many fittings will I need?", "Two for a first suit: a basted fitting and a final one. Once your pattern is on file, usually one."],
    ["Can you come to my office?", "Yes. We measure and fit at offices and homes across Mumbai, on request."],
    ["How long does a suit take?", "Three to four weeks from choosing the cloth; wedding wardrobes take five to eight."],
  ],
  "Cloth & cost": [
    ["What does a suit cost?", "From ₹48,000, depending mostly on the cloth. You'll have a written quote before we cut."],
    ["Where is your cloth from?", "Mills in Italy, England and India: 400+ swatches of wool, linen-wool, cotton and silk."],
  ],
  "Payment & changes": [
    ["How do I pay?", "A 50% advance once the cloth is chosen, the balance at the final fitting. UPI, card or bank transfer."],
    ["Can I cancel an order?", "Yes, with a full refund, until the cloth is cut. After that, made-to-measure pieces can't be returned, but we'll alter them until they fit."],
    ["Are alterations included?", "One free alteration within 30 days of delivery. Any fault in our making is fixed free, whenever you find it."],
  ],
};
