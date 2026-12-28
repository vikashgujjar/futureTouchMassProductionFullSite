import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Linen Loom: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-05");
export const to = sitePaths("boutique-05");

export const info: SiteInfo = {
  business: "Linen Loom",
  legalName: "Linen Loom Handloom Clothing",
  industry: "boutiques",
  address: "Studio: Assagao, North Goa 403507 · Store: 12th Main, Indiranagar, Bengaluru 560038",
  city: "Goa",
  phone: "+91 832 226 8140",
  email: "hello@linenloom.in",
  hours: [["Bengaluru store", "Tue – Sun, 11 am – 8 pm"], ["Assagao studio", "Saturdays, 10 am – 4 pm"], ["Mending desk", "Replies within 2 working days"]],
  updated: "1 December 2026",
  deposit: "Orders are paid in full at checkout. Mending is free for life; take-back credit is issued once we receive the piece.",
};

export const links = [
  { label: "Shop & services", href: to.services, key: "services" },
  { label: "Provenance", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  dye: string;
  dyeName: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  steps: [string, string][];
  faq: [string, string][];
};

export const pieces: [string, string, string, string, PhotoData][] = [
  ["Ponduru khadi shirt", "Indigo · natural dye", "₹4,200", "#26365c", p.gallery[0]],
  ["Phulia linen dress", "Oat · undyed", "₹6,800", "#d9cdb4", p.s.dresses],
  ["Wide-leg trousers", "Olive · harda", "₹4,900", "#6b7240", p.gallery[1]],
  ["Market tote", "Handwoven jute", "₹1,800", "#b8925b", p.gallery[5]],
];

export const services: Service[] = [
  {
    slug: "monsoon-edit",
    name: "The monsoon edit",
    dye: "#26365c",
    dyeName: "Indigo",
    photo: p.tall,
    line: "Shirts, dresses and trousers in handwoven linen and khadi, made in runs of 40.",
    lead: "Issue 09, The Monsoon Weave: shirts, dresses, trousers and totes in handwoven linen and khadi from Bhagalpur, Phulia and Ponduru, naturally dyed, then cut and finished by hand in our Assagao workshop. Each style is made in a run of 40.",
    facts: [["Run size", "40 per style"], ["Cloth", "Handwoven linen & khadi"], ["Dyes", "Indigo, harda, madder"], ["Synthetic fibre", "None"]],
    steps: [["Field", "Rain-fed flax and desi cotton."], ["Loom", "Woven by hand in Phulia, Ponduru, Bhagalpur."], ["Vat", "Dyed with indigo, harda and madder."], ["Workshop", "Cut and finished in Assagao."]],
    faq: [
      ["Will the colour fade?", "Natural dyes soften gently over time. Wash cold, in shade, with a mild soap."],
      ["Does linen shrink?", "Our cloth is pre-washed, so expect 1–2% at most."],
    ],
  },
  {
    slug: "free-mending",
    name: "Free mending, for life",
    dye: "#a4452c",
    dyeName: "Madder",
    photo: p.team[2],
    line: "Loose seam, worn elbow, missing button? We repair it by hand, free, forever.",
    lead: "For as long as you own a Linen Loom piece, we'll mend it by hand, free. Book a mend in your account, post it with the prepaid label or drop it at the Bengaluru store, and it comes back within 14 days, often with a visible, sashiko-style patch if you'd like one.",
    facts: [["Cost", "Free, for life"], ["Turnaround", "Within 14 days"], ["Postage", "Prepaid label"], ["Style", "Invisible or visible mend"]],
    steps: [["Book", "Book a mend in your account."], ["Send", "Use the prepaid label, or drop it in store."], ["Mend", "Repaired by hand in Assagao."], ["Return", "Back to you within 14 days."]],
    faq: [
      ["Is there a limit?", "No limit, for normal wear and tear, for as long as you own the piece."],
      ["Do you mend other brands?", "Not yet; we'd rather keep the queue short for our own pieces."],
    ],
  },
  {
    slug: "take-back",
    name: "Take-back for credit",
    dye: "#c9a227",
    dyeName: "Harda",
    photo: p.gallery[3],
    line: "Send back worn pieces you're done with for 20% store credit.",
    lead: "Finished with a piece? Send it back and get 20% of what you paid as store credit. We mend and resell good pieces in our Second Run rail, and cut the rest into patches for mending and our market totes.",
    facts: [["Credit", "20% of the price paid"], ["Condition", "Worn is fine"], ["Postage", "Prepaid label"], ["After", "Resold, or cut into patches"]],
    steps: [["Request", "From your order history."], ["Post", "Prepaid label, any condition."], ["Credit", "20% added when it arrives."], ["Second life", "Mended and resold, or reused."]],
    faq: [
      ["Can I get cash instead?", "No, credit only, valid for two years."],
      ["What if the piece is torn?", "Send it anyway. Torn pieces become patches."],
    ],
  },
  {
    slug: "meet-the-weaver",
    name: "Meet the weaver",
    dye: "#5c6b3a",
    dyeName: "Pomegranate",
    photo: p.about,
    line: "Scan the tag on any piece to see who wove its cloth, and where.",
    lead: "Every Linen Loom tag carries a code. Scan it to meet the weaving family who made the cloth, see the village and the loom, and read how many metres they wove for your run. We buy directly from 42 families.",
    facts: [["Families", "42, bought from directly"], ["Clusters", "Phulia, Ponduru, Bhagalpur"], ["On the tag", "Weaver, village, metres"], ["Packaging", "100% plastic-free"]],
    steps: [["Scan", "The code on the hang tag."], ["Meet", "The weaving family and their loom."], ["See", "The village and the dye house."], ["Write", "Send a note; we'll pass it on."]],
    faq: [
      ["Are the weavers paid fairly?", "We agree prices with each family directly before weaving starts and pay half in advance."],
      ["Can I visit a weaving cluster?", "We run two small trips a year to Phulia; join the newsletter for dates."],
    ],
  },
  {
    slug: "studio-visits",
    name: "Assagao studio Saturdays",
    dye: "#8fa3b8",
    dyeName: "Faded indigo",
    photo: p.gallery[2],
    line: "Visit the workshop, try the runs, and watch the tailors cut by hand.",
    lead: "Our Assagao workshop opens on Saturdays. See the cutting tables, try the current run, bring a piece for mending, and stay for tea under the mango tree. Natural-dye demonstrations run on the first Saturday of every month.",
    facts: [["When", "Saturdays, 10 am – 4 pm"], ["Where", "Assagao, North Goa"], ["Dye demo", "First Saturday, 11 am"], ["Booking", "Not needed"]],
    steps: [["Arrive", "Any time on a Saturday."], ["Try", "Every style in the current run."], ["Watch", "Cutting and finishing by hand."], ["Mend", "Bring a piece; we'll fix it there."]],
    faq: [
      ["Do I need to book?", "No, just come by. For groups of more than six, please email first."],
      ["Can I buy at the studio?", "Yes, the full current run is on the rail."],
    ],
  },
];

export const footprint: [string, string][] = [["0", "synthetic fibres in any garment"], ["85%", "of our fibre is rain-fed, not irrigated"], ["42", "weaving families we buy from directly"], ["100%", "plastic-free packaging"]];

export const journal: [string, string, PhotoData][] = [
  ["Why handloom linen softens with every wash", "5 min read", p.gallery[2]],
  ["A day with the indigo dyers of Ponduru", "9 min read", p.about],
  ["How to mend, not replace", "4 min read", p.cta],
];

export const faq: Record<string, [string, string][]> = {
  "Clothes & care": [
    ["How should I wash handloom linen?", "Cold, gentle, in shade, with a mild soap. It softens with every wash."],
    ["Do you restock styles?", "Each style is made in a run of 40. Some come back in a later season in a new dye."],
    ["How do your sizes run?", "True to size with a relaxed fit. Every product page lists flat measurements in cm."],
  ],
  "Orders & returns": [
    ["Can I return something?", "Yes, unworn with the tag on, within 7 days of delivery, for a refund or exchange."],
    ["How long does delivery take?", "3–6 working days across India, in plastic-free packaging."],
  ],
  "Mending & take-back": [
    ["Is mending really free forever?", "Yes, for normal wear and tear on any Linen Loom piece, for as long as you own it."],
    ["How does take-back credit work?", "Send back a piece you're done with and we add 20% of its price as credit, valid two years."],
  ],
};
