import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Thread & Theory: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-03");
export const to = sitePaths("boutique-03");

export const info: SiteInfo = {
  business: "Thread & Theory",
  legalName: "Thread & Theory Apparel",
  industry: "boutiques",
  address: "7 Chapel Road, Bandra West, Mumbai 400050",
  city: "Mumbai",
  phone: "+91 22 2655 0170",
  email: "drops@threadandtheory.in",
  hours: [["Store, Tue – Sun", "12 – 9 pm"], ["Monday", "Closed"], ["Drops", "Every other Saturday, 6 pm IST"]],
  updated: "1 December 2026",
  deposit: "Drop orders are paid in full at checkout. Screen-print workshop places are paid when you book.",
};

export const links = [
  { label: "Shop & drops", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Item = { code: string; t: string; pr: string; tag: string; photo: PhotoData };
export type Service = {
  slug: string;
  name: string;
  code: string;
  ink: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  how: [string, string][];
  faq: [string, string][];
};

export const drop: Item[] = [
  { code: "TT-017-01", t: "Boxy tee 'Noise'", pr: "₹2,499", tag: "New", photo: p.gallery[0] },
  { code: "TT-017-02", t: "Distressed denim set", pr: "₹6,999", tag: "New", photo: p.gallery[2] },
  { code: "TT-017-03", t: "Six-panel cap", pr: "₹1,499", tag: "New", photo: p.gallery[3] },
  { code: "TT-017-04", t: "Heavy hoodie, onyx", pr: "₹4,999", tag: "Raffle", photo: p.gallery[5] },
  { code: "TT-017-05", t: "Varsity jacket", pr: "₹7,999", tag: "New", photo: p.tall },
  { code: "TT-017-06", t: "Ripstop overshirt", pr: "₹3,999", tag: "New", photo: p.cta },
];

export const services: Service[] = [
  {
    slug: "drop-017",
    name: "Drop 017 · Signal",
    code: "017",
    ink: "#ff48b0",
    photo: p.hero,
    line: "Six pieces, 200 of each. Saturday 6 pm, online and in Bandra.",
    lead: "Drop 017, \"Signal\", is six pieces cut and printed in Mumbai, 200 of each. It goes live at 6 pm on Saturday, online and in the Chapel Road store at the same moment. No restocks, ever.",
    facts: [["Pieces", "6"], ["Made", "200 of each"], ["Live", "Saturday, 6 pm IST"], ["Where", "Online + Bandra store"]],
    how: [["Set an alert", "Turn on drop alerts for a 10-minute warning."], ["Add to cart", "Your cart holds items for 15 minutes."], ["One per person", "One of each piece per account."], ["Ships Monday", "Free shipping over ₹3,000."]],
    faq: [
      ["Will it restock?", "Never. When a drop sells out it goes to the archive."],
      ["Is the store stock separate?", "Yes, a share of each piece is held for the store and sold first come, first served."],
    ],
  },
  {
    slug: "raffles",
    name: "Sneaker raffles",
    code: "RFL",
    ink: "#0078bf",
    photo: p.gallery[3],
    line: "40 pairs. One entry each. Drawn Friday 8 pm, winners told by SMS.",
    lead: "Our sneakers are made in tiny runs, so we sell them by raffle, not by refresh. Enter once with your size; we draw winners live on Friday at 8 pm and send an SMS with a 24-hour payment link.",
    facts: [["Pairs", "40"], ["Entries", "One per person"], ["Draw", "Friday, 8 pm"], ["Payment", "24-hour link by SMS"]],
    how: [["Enter", "Name, phone and size. That's it."], ["Draw", "Live on Friday at 8 pm."], ["Pay", "Winners get a 24-hour link."], ["Collect", "Ship or pick up in Bandra."]],
    faq: [
      ["Can I enter twice?", "No. Duplicate entries, addresses and bot entries are removed."],
      ["What if I don't pay in time?", "Your pair goes to the next name drawn."],
    ],
  },
  {
    slug: "archive",
    name: "The archive",
    code: "ARC",
    ink: "#ffe800",
    photo: p.about,
    line: "Every past drop, from 001 to 016. Never restocked, sometimes exhibited.",
    lead: "Every drop lives on in the archive: the sketches, the screens and one sample of every piece, hung in the back room of the Chapel Road store. Come and look; nothing back there is for sale.",
    facts: [["Drops", "001 – 016"], ["Latest", "016 · Static"], ["On show", "Back room, Bandra"], ["For sale", "Never"]],
    how: [["016 · Static", "Graphic tees and a coach jacket"], ["015 · Concrete", "Washed grey fleece"], ["014 · Monsoon", "Ripstop and rain shells"], ["013 · Late Train", "Night-print denim"]],
    faq: [
      ["Can I buy an archive piece?", "No. We never restock or sell archive samples."],
      ["Can I see the archive?", "Yes, it's in the back room of the store during opening hours."],
    ],
  },
  {
    slug: "screen-print-studio",
    name: "Screen-print studio",
    code: "INK",
    ink: "#00a95c",
    photo: p.team[2],
    line: "Saturday-morning workshops: print your own tee on our presses.",
    lead: "Before each drop goes on the press, we open the studio for a two-hour Saturday workshop. Learn to expose a screen, mix ink and pull a print, and leave with two tees you printed yourself.",
    facts: [["Length", "2 hours"], ["Group", "Up to 8"], ["Price", "₹1,800, two tees included"], ["When", "Saturday mornings, 10 am"]],
    how: [["Design", "Bring artwork or use ours."], ["Expose", "Burn your screen."], ["Print", "Mix ink, pull, cure."], ["Take home", "Two tees, plus your screen."]],
    faq: [
      ["Do I need experience?", "None. We'll show you everything."],
      ["Can I bring my own tees?", "Yes, cotton works best. Our blanks are included in the price."],
    ],
  },
  {
    slug: "bandra-store",
    name: "Bandra store",
    code: "BND",
    ink: "#ff6c2f",
    photo: p.s.dresses,
    line: "Try on, swap sizes, get hems taken up free, and hang out on drop night.",
    lead: "Our Chapel Road store is where every drop launches in person. Try everything on, swap sizes within 7 days, and get jeans hemmed free while you wait. On drop nights, there's a DJ and a queue.",
    facts: [["Address", "7 Chapel Road, Bandra W"], ["Open", "Tue – Sun, 12 – 9 pm"], ["Hemming", "Free, while you wait"], ["Exchanges", "Within 7 days"]],
    how: [["Try on", "Every piece in every size."], ["Hem", "Free on denim, 20 minutes."], ["Swap", "Size exchanges within 7 days."], ["Drop night", "DJ, queue, first come first served."]],
    faq: [
      ["Is there a queue on drop days?", "Usually, from about 4 pm. Each person can buy one of each piece."],
      ["Can I reserve something?", "No, not on drop day. Other days, we'll hold a piece for 24 hours."],
    ],
  },
];

export const archive: [string, string, string][] = [["016", "Static", "Graphic tees and a coach jacket"], ["015", "Concrete", "Washed grey fleece"], ["014", "Monsoon", "Ripstop and rain shells"], ["013", "Late Train", "Night-print denim"]];

export const rules: [string, string][] = [
  ["One per person", "Every drop is limited to one pair or piece per account."],
  ["No bots", "Orders from scripts or duplicate addresses are cancelled and refunded."],
  ["15-min cart", "Items sit in your cart for 15 minutes, then go back to the pool."],
  ["No resale", "Resold pieces get the account banned from future raffles."],
];

export const sizes: [string, string, string, string][] = [["S", "96", "68", "Slim fit"], ["M", "104", "71", "Relaxed"], ["L", "112", "74", "Relaxed"], ["XL", "120", "76", "Boxy"]];

export const crew = [
  { n: "Sana Merchant", r: "Founder · design", photo: p.team[0] },
  { n: "Alisha Fernandes", r: "Print studio", photo: p.team[1] },
];

export const faq: Record<string, [string, string][]> = {
  "Drops": [
    ["When do drops go live?", "Every other Saturday at 6 pm IST. Turn on alerts in your account to get a 10-minute warning."],
    ["Do you restock?", "Never. When a drop sells out it goes to the archive for good."],
    ["How many can I buy?", "One of each piece per person, online or in the store."],
  ],
  "Orders & shipping": [
    ["How much is shipping?", "Free over ₹3,000 anywhere in India; ₹150 below that. Drops ship from Monday."],
    ["Can I return a drop item?", "Yes. Within 7 days, unworn with tags, for a size exchange or a refund. Workshop places and altered pieces can't be returned."],
  ],
  "Sizing": [
    ["How do your pieces fit?", "We cut oversized. Size down for a regular fit; the size guide is measured flat in cm."],
    ["How heavy are the hoodies?", "320 GSM heavyweight cotton fleece."],
  ],
};
