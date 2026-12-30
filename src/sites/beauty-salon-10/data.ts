import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Halo Hair Lab: the business behind the website. Shared facts with its landing page, kept here so the website never
   depends on the landing page's code. */

export const p = getPhotos("beauty-salon-10");
export const to = sitePaths("beauty-salon-10");

export const info: SiteInfo = {
  business: "Halo Hair Lab",
  legalName: "Halo Hair Lab Private Limited",
  industry: "beauty-salons",
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  city: "Hyderabad",
  phone: "+91 40 4012 9090",
  email: "lab@halohair.in",
  hours: [["Tuesday – Sunday", "10 am – 8 pm"], ["Monday", "By appointment"]],
  updated: "1 December 2026",
  deposit: "Colour corrections and appointments longer than three hours are held with a ₹2,000 deposit, deducted from your bill.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const signatures = [
  { slug: "liquid-copper", n: "Liquid Copper", d: "Multi-tonal copper built in three glazes for a molten finish.", pr: "₹11,500", photo: p.s.color },
  { slug: "lived-in-blonde", n: "Lived-in Blonde", d: "Hand-painted balayage that grows out beautifully for 16 weeks.", pr: "₹14,000", photo: p.s.hair },
  { slug: "mirror-gloss", n: "Mirror Gloss", d: "Acidic bond-building gloss for glass-like shine between colours.", pr: "₹4,500", photo: p.gallery[0] },
];

export const shades = [
  ["Burnt Copper", "#b5532a"],
  ["Cinnamon", "#8b4a2b"],
  ["Champagne", "#e6cfa7"],
  ["Mocha Ash", "#5b4636"],
  ["Rose Gold", "#d79a8a"],
  ["Espresso", "#2b1d16"],
];

type Detail = {
  photo: PhotoData;
  time: string;
  lasts: string;
  lift: [number, number];
  from: string;
  toC: string;
  formula: [string, string][];
  steps: [string, string][];
  care: string[];
  upkeep: [string, string][];
  faq: [string, string][];
};

export const details: Record<string, Detail> = {
  "liquid-copper": {
    photo: p.s.color, time: "2 h 30 min", lasts: "8–10 weeks", lift: [5, 7], from: "#4a3426", toC: "#b5532a",
    formula: [["Base", "7.43 copper gold, 30 g"], ["Mid glaze", "7.44 intense copper, 20 g"], ["Ends", "8.34 golden copper, 15 g"], ["Developer", "6% / 20 vol, 1 : 1.5"], ["Processing", "35 min at room temperature"]],
    steps: [["Consult & strand test", "Undertone read under daylight; strand test 48 hours before."], ["Three glazes", "Base, mid and ends formulated separately, so the copper moves like metal."], ["Bond builder", "Mixed into every bowl to protect the hair while it lifts."], ["Acid gloss", "Seals the cuticle and adds the molten shine."]],
    care: ["Wash in cool water", "Colour-safe, sulphate-free shampoo", "Copper gloss top-up at 5 weeks"],
    upkeep: [["Week 0", "Full, molten copper"], ["Week 5", "Gloss top-up"], ["Week 10", "Root and refresh"]],
    faq: [["Will copper fade fast?", "Copper is the quickest colour to fade. The gloss top-up and cool water keep it rich for 8–10 weeks."], ["Does it suit Indian skin?", "Beautifully. We choose a gold, red or rose base depending on your undertone."]],
  },
  "lived-in-blonde": {
    photo: p.s.hair, time: "3 h 30 min", lasts: "14–16 weeks", lift: [3, 8], from: "#2b1d16", toC: "#e6cfa7",
    formula: [["Lightener", "Clay lightener with bond builder"], ["Developer", "6% / 20 vol on mid-lengths, 3% at the root"], ["Technique", "Hand-painted balayage, open air"], ["Toner", "9.12 pearl ash, 10 min"], ["Gloss", "Acidic clear gloss"]],
    steps: [["Consult & strand test", "We check your history; past henna or box dye changes the plan."], ["Hand painting", "Lightener painted in soft ribbons, deeper at the root for a natural grow-out."], ["Toning", "Pearl or beige toner to take out the brass that dark hair lifts through."], ["Bond repair & gloss", "A bond treatment and gloss to finish the session strong and shiny."]],
    care: ["Purple shampoo once a week", "Heat protection, always", "Toner refresh every 6–8 weeks"],
    upkeep: [["Week 0", "Soft, bright blonde"], ["Week 8", "Toner refresh"], ["Week 16", "Next balayage session"]],
    faq: [["Can I go blonde in one visit?", "Dark Indian hair usually needs two or three sessions for a cool blonde. We'll say so honestly at consultation."], ["Will it damage my hair?", "Every bowl has a bond builder, and we won't lift hair that isn't healthy enough."]],
  },
  "mirror-gloss": {
    photo: p.gallery[0], time: "45 min", lasts: "4–6 weeks", lift: [0, 0], from: "#3a2a22", toC: "#5b4636",
    formula: [["Gloss", "Acidic demi-permanent, pH 4.5"], ["Shade", "Clear, or tinted to refresh your colour"], ["Developer", "1.9% / 6 vol"], ["Processing", "20 min under heat"], ["Finish", "Cold rinse and silk press"]],
    steps: [["Clarify", "A gentle clarifying wash removes product build-up."], ["Gloss", "Applied root to ends at the basin, clear or tinted."], ["Seal", "Twenty minutes under heat, then a cold rinse to close the cuticle."], ["Silk finish", "Blow-dry with a round brush for maximum reflection."]],
    care: ["Wait 48 hours before washing", "Cool water and silk pillowcase", "Repeat every 4–6 weeks"],
    upkeep: [["Week 0", "Glass-like shine"], ["Week 3", "Still glossy"], ["Week 6", "Next gloss"]],
    faq: [["Does gloss change my colour?", "A clear gloss doesn't. A tinted gloss can warm, cool or deepen your shade slightly."], ["Is it safe for natural hair?", "Yes. It contains no ammonia and doesn't lighten."]],
  },
  "colour-correction": {
    photo: p.tall, time: "4–6 h, quoted", lasts: "Depends on the plan", lift: [2, 7], from: "#7a3d1f", toC: "#b79a7a",
    formula: [["Diagnosis", "Strand tests on three sections"], ["Removal", "Colour remover or gentle lightener as needed"], ["Fill", "Re-pigment with warm tones where hair is over-lightened"], ["Tone", "Formulated for the end shade"], ["Bond care", "Bond builder in every step"]],
    steps: [["Paid consultation", "45 minutes, ₹1,500, adjusted against the service. We test before we promise."], ["A written plan", "Sessions, cost and what's realistic, signed off by you."], ["Correction", "Banding, brass or patchy box dye corrected step by step."], ["Recovery", "A bond and moisture treatment to finish."]],
    care: ["Bond-repair mask weekly", "Low heat for two weeks", "Follow the plan between sessions"],
    upkeep: [["Session 1", "Even out the canvas"], ["Session 2", "Build the colour"], ["Session 3", "Refine and gloss"]],
    faq: [["How much will it cost?", "We quote after the strand test. Most corrections take two sessions."], ["Why is there a deposit?", "Corrections block out a colourist for most of a day, so we hold them with ₹2,000, deducted from your bill."]],
  },
  "bond-repair": {
    photo: p.gallery[4], time: "60 min", lasts: "Builds over 3 sessions", lift: [0, 0], from: "#6b4a35", toC: "#8b4a2b",
    formula: [["Step 1", "Bond multiplier, 10 min"], ["Step 2", "Bond perfector, 15 min under heat"], ["Mask", "Protein and lipid mask"], ["pH", "Acidic seal, pH 4"], ["Finish", "Air-dry or soft blow-dry"]],
    steps: [["Hair check", "Elasticity and porosity tested on a wet strand."], ["Bond multiplier", "Rebuilds broken disulphide bonds inside the hair."], ["Perfector and mask", "A deep conditioning step under heat."], ["Seal", "An acidic rinse to close the cuticle."]],
    care: ["Use the home step weekly", "Heat protection, always", "Trim every 10 weeks"],
    upkeep: [["Week 0", "Softer, stronger"], ["Week 2", "Second session"], ["Week 4", "Third session"]],
    faq: [["Who is it for?", "Anyone who has lightened, coloured or heat-styled their hair, or is about to."], ["Can I have it with colour?", "Yes. We add the first step to every colour bowl at no extra cost."]],
  },
};

export const services = [
  ...signatures.map((s) => ({ slug: s.slug, name: s.n, d: s.d, pr: s.pr })),
  { slug: "colour-correction", name: "Colour Correction", d: "Banding, brass and box dye, corrected with a written plan and honest timelines.", pr: "₹9,000" },
  { slug: "bond-repair", name: "Bond Repair", d: "A three-step treatment that rebuilds strength inside lightened or damaged hair.", pr: "₹3,800" },
].map((s) => ({ ...s, ...details[s.slug] }));
export type Service = (typeof services)[number];

export const spots = [
  { n: "01", t: "Daylight booth", d: "Colour is read under calibrated 6500K light, never salon yellow.", x: 22, y: 30 },
  { n: "02", t: "The scale", d: "Every bowl is weighed to 0.1 g and logged to your file.", x: 58, y: 46 },
  { n: "03", t: "Wash bar", d: "Reclining basins with filtered, softened water.", x: 78, y: 70 },
  { n: "04", t: "Gloss station", d: "Where every colour service finishes.", x: 36, y: 74 },
];
export const team = [
  { n: "Nikita Varma", r: "Founder & creative director", f: "7.43 + 7.44 · copper, always", y: "14 yrs" },
  { n: "Sara D'Souza", r: "Senior colourist", f: "Clay lightener · 9.12 pearl", y: "9 yrs" },
  { n: "Aanya Ali", r: "Colour technician", f: "Remover · fill · tone", y: "5 yrs" },
];

export const levels = ["#120c09", "#22160f", "#3a2619", "#4f3422", "#6b4a32", "#8a6545", "#a8835c", "#c4a27a", "#dcc19c", "#efdcbf"];

export const faq: Record<string, [string, string][]> = {
  Colour: [
    ["Why do I need a strand test?", "It shows how your hair lifts and takes colour, and checks for sensitivity. It's free, takes ten minutes, and must be done 48 hours before your colour."],
    ["I've used henna. Can you colour my hair?", "Often, yes, but henna changes how lightener behaves. Tell us at consultation; we may need to test a few strands first."],
    ["Can I go from black to blonde in one day?", "Rarely without damage. We usually plan two or three sessions, and we'll be honest about what's possible."],
  ],
  Booking: [
    ["Is the consultation really free?", "Yes, for new guests. Colour corrections need a 45-minute paid consultation (₹1,500), adjusted against the service."],
    ["Do you take a deposit?", "Only for colour corrections and appointments over three hours: ₹2,000, deducted from your bill."],
    ["How do I cancel?", "Give us 24 hours' notice. Late cancellations may be charged 50% of the booked service."],
  ],
  Care: [
    ["What shampoo should I use?", "Sulphate-free and colour-safe. We'll tell you exactly which works for your colour, and you're never obliged to buy from us."],
    ["How often should I come back?", "Glosses every 4–6 weeks, copper refreshes at 8–10, blonde sessions every 14–16."],
    ["My colour faded early. What now?", "Come back within 7 days and we'll look at it with you, free of charge."],
  ],
};

export const reviews = [
  { q: "The copper gloss they built for me photographs like liquid metal. Six weeks on, still no brass.", n: "Naina R.", s: "Liquid Copper", c: "#b5532a" },
  { q: "They talked me out of bleaching twice, then gave me the blonde I wanted on the third visit. Worth the wait.", n: "Ishita S.", s: "Lived-in Blonde", c: "#e6cfa7" },
  { q: "Two years of box dye, fixed in two sessions with a written plan. I finally recognise my own hair.", n: "Pooja K.", s: "Colour Correction", c: "#7a3d1f" },
];
