import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";

/* Glow Theory: the business behind the website. Shared facts with its landing page, kept here so the website never
   depends on the landing page's code. */

export const p = getPhotos("beauty-salon-05");
export const to = sitePaths("beauty-salon-05");

type Drop = {
  time: string;
  lasts: string;
  tea: string;
  steps: [string, string][];
  vibe: [string, number][];
  includes: string[];
  dos: string[];
  donts: string[];
  faq: [string, string][];
};

export const info: SiteInfo = {
  business: "Glow Theory",
  legalName: "Glow Theory Beauty Bar LLP",
  industry: "beauty-salons",
  address: "Shop 7, Linking Road, Khar West, Mumbai 400052",
  city: "Mumbai",
  phone: "+91 99300 11223",
  email: "hey@glowtheory.in",
  hours: [["Every day", "11 am – 10 pm"]],
  updated: "1 December 2026",
  deposit: "We don't take deposits for regular services. Glow Club is billed monthly and can be cancelled any time before the next billing date.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const hits = [
  { slug: "glass-skin-facial", name: "Glass Skin Facial", price: "₹2,999", tag: "Bestseller", photo: p.s.skin, rot: "-rotate-2" },
  { slug: "copper-glow-colour", name: "Copper Glow Colour", price: "₹3,499", tag: "Trending", photo: p.s.color, rot: "rotate-2" },
  { slug: "chrome-nails", name: "Chrome Nails", price: "₹1,499", tag: "New", photo: p.s.nails, rot: "-rotate-1" },
  { slug: "wolf-cut", name: "Wolf Cut", price: "₹1,299", tag: "Viral", photo: p.s.hair, rot: "rotate-1" },
];

export const drops: Record<string, Drop> = {
  "glass-skin-facial": {
    time: "60 min",
    lasts: "Glow lasts about a week",
    tea: "Our bestseller for a reason: a deep cleanse, gentle enzyme peel, hydra-infusion and a cold-globe massage that leaves skin looking literally reflective. No harsh extractions, no red face for two days.",
    steps: [["Skin scan", "We check your skin under a magnifier lamp and pick the serums."], ["Deep cleanse", "Double cleanse and a gentle enzyme peel."], ["Hydra-infusion", "Hyaluronic serum pushed in with a hydra wand."], ["Cold globes", "Ice-cold globe massage to de-puff and seal it all in."]],
    vibe: [["Glow factor", 5], ["Pain level", 1], ["Time", 3], ["Upkeep", 2]],
    includes: ["Skin scan", "Double cleanse", "Enzyme peel", "Hydra-infusion", "Cold-globe massage", "SPF finish"],
    dos: ["SPF every day this week", "Drink water like it's your job", "Use a gentle cleanser"],
    donts: ["No retinol for 48 hours", "No scrubs for 3 days", "Skip the steam room"],
    faq: [["Can I do this before an event?", "Yes, 1–2 days before is the sweet spot."], ["Is it OK for acne-prone skin?", "Yes. Tell us about active breakouts and we'll adjust."]],
  },
  "copper-glow-colour": {
    time: "2½ hours",
    lasts: "Refresh every 6–8 weeks",
    tea: "The copper everyone keeps asking about: a warm, glossy shade blended for your skin tone, from soft strawberry to full cinnamon. We pre-lighten only if your base needs it, and finish with a gloss that makes it pop on camera.",
    steps: [["Shade match", "We swatch three coppers against your skin in daylight."], ["Prep", "Bond builder in, gentle pre-lightening if needed."], ["Colour", "Copper applied root to tip, timed for your hair."], ["Gloss", "A shine gloss and a bouncy blow-dry."]],
    vibe: [["Glow factor", 5], ["Pain level", 1], ["Time", 4], ["Upkeep", 4]],
    includes: ["Patch test (48 hrs before)", "Shade match", "Bond builder", "Copper colour", "Shine gloss", "Blow-dry"],
    dos: ["Wash in cool water", "Use a colour-safe shampoo", "Book a gloss at 4 weeks"],
    donts: ["No washing for 48 hours", "Avoid chlorine pools", "Skip clarifying shampoo"],
    faq: [["Will copper fade fast?", "Copper is the fastest-fading shade, honestly. A gloss at four weeks keeps it bright."], ["Can I go copper from black?", "Yes, with pre-lightening. It may take two sessions for the brightest shades."]],
  },
  "chrome-nails": {
    time: "75 min",
    lasts: "3 weeks, chip-free",
    tea: "Mirror-finish chrome on gel, in silver, gold, pearl or aurora. We prep your nails properly first, so the chrome lies flat and lasts. Add 3D art, charms or French tips if you want extra.",
    steps: [["Prep", "Shape, cuticle care and a light buff."], ["Gel base", "Base and colour coats, cured under LED."], ["Chrome", "Chrome powder rubbed in for the mirror finish."], ["Seal", "No-wipe top coat and cuticle oil."]],
    vibe: [["Glow factor", 4], ["Pain level", 1], ["Time", 3], ["Upkeep", 3]],
    includes: ["Shape & cuticle care", "Gel base & colour", "Chrome powder of your choice", "Top coat", "Cuticle oil"],
    dos: ["Cuticle oil daily", "Wear gloves for dishes", "Book removal with us"],
    donts: ["Don't peel them off", "Don't use them as tools", "Avoid acetone at home"],
    faq: [["Can you do chrome on natural nails?", "Yes, on a gel overlay. Extensions are optional."], ["How long does removal take?", "About 20 minutes, and it's ₹499 or free with your next set."]],
  },
  "wolf-cut": {
    time: "60 min",
    lasts: "Trim every 6–8 weeks",
    tea: "Shaggy layers on top, length at the back, and a lot of texture. We cut it to your hair type, so it works air-dried, not only after a 40-minute styling session. Curtain bangs included if you want them.",
    steps: [["Consult", "References out. We tell you honestly how it'll look on your hair."], ["Wash", "Quick wash and condition."], ["Cut", "Layers cut dry for texture, with a razor for the shag."], ["Style", "Texture spray, a quick diffuse and a how-to."]],
    vibe: [["Glow factor", 4], ["Pain level", 1], ["Time", 2], ["Upkeep", 3]],
    includes: ["Consultation", "Wash", "Dry & razor cut", "Curtain bangs (optional)", "Styling lesson"],
    dos: ["Use texture spray or mousse", "Scrunch while drying", "Trim every 6–8 weeks"],
    donts: ["Don't brush it out dry", "Don't over-straighten it", "Skip heavy oils at the root"],
    faq: [["Will it work on straight hair?", "Yes, with texture spray. It's easiest on wavy hair."], ["Can I grow it out later?", "Yes, we'll plan the grow-out so there's no awkward phase."]],
  },
};

export const stories = [
  ["2021", "A ring light and a chair", "Zoya starts doing nails from her bedroom in Khar. The waitlist hits 400 in a month.", p.gallery[0]],
  ["2022", "Shop 7 opens", "A tiny shop on Linking Road, painted lilac in one weekend by twelve friends.", p.gallery[1]],
  ["2024", "Hair joins the chat", "Ria brings scissors, a razor and an opinion about every wolf cut on the internet.", p.gallery[2]],
  ["2026", "Open till 10", "Fourteen of us, open every day till 10pm, because life doesn't stop at 7.", p.gallery[3]],
] as const;

export const green = ["Honest prices on the wall", "Student pricing, always", "Pets welcome in the lounge", "We say no if it'll wreck your hair", "Playlist requests honoured"];

export const red = ["Surprise add-ons on the bill", "Judging your DIY bleach", "Pressure to buy products", "Rushing you out of the chair", "Gatekeeping aftercare"];

export const menu: Record<string, [string, string][]> = {
  Hair: [["Wolf / butterfly cut", "₹1,299"], ["Copper glow colour", "₹3,499"], ["Money piece", "₹1,999"], ["Silk press", "₹1,799"], ["Bubble braids", "₹999"], ["Scalp detox", "₹899"]],
  Face: [["Glass skin facial", "₹2,999"], ["Brow lamination", "₹1,499"], ["Lash lift & tint", "₹1,799"], ["Event glam", "₹2,499"], ["Hydra-dermabrasion", "₹3,999"], ["Blackhead SOS", "₹999"]],
  Nails: [["Chrome nails", "₹1,499"], ["Gel extensions", "₹1,999"], ["3D nail art (per nail)", "₹199"], ["Builder gel overlay", "₹1,299"], ["Spa pedicure", "₹1,199"], ["Removal & repair", "₹499"]],
};

export const combos = [
  ["Main character", "Glass skin facial + brow lamination", "₹4,498", "₹3,799", "bg-[#ff9ad5]"],
  ["Soft launch", "Wolf cut + scalp detox", "₹2,198", "₹1,899", "bg-white"],
  ["Hard launch", "Copper glow + chrome nails", "₹4,998", "₹4,299", "bg-[#b79cff]"],
];

export const chat: Record<string, [string, string][]> = {
  Booking: [
    ["Do you take walk-ins?", "Yes, but weekends get busy, so booking skips the queue."],
    ["Can I cancel at the last minute?", "Free up to 24 hours before. Later than that we charge 50%, because someone kept that slot for you."],
    ["Do you have a student discount?", "Yes: 20% off Monday to Thursday with a valid college ID."],
  ],
  Hair: [
    ["Can you fix my DIY bleach?", "Yes. Book a consultation and we'll make a plan, no judgement."],
    ["Do I need a patch test?", "For any colour, yes, 48 hours before. It's free and takes five minutes."],
  ],
  Nails: [
    ["How long do chrome nails last?", "About three weeks chip-free, if you use cuticle oil and don't pick."],
    ["Can I bring my own nail design?", "Yes. Send it on WhatsApp when you book so we can plan the time."],
  ],
  "Visiting": [
    ["Can I bring my dog?", "If they're calm, yes. The lounge has a water bowl."],
    ["What is Glow Club?", "₹499 a month: 15% off every visit, a birthday blow-dry and first pick of weekend slots."],
  ],
};

export const services = hits.map((x) => ({ ...x, ...drops[x.slug] }));
export type Service = (typeof services)[number];

export const crew = [
  { name: "Zoya", role: "Nail lead", stats: [["Chrome", 99], ["Speed", 87], ["Playlist", 92]] as [string, number][] },
  { name: "Ria", role: "Hair & cuts", stats: [["Razor", 96], ["Banter", 99], ["Patience", 81]] as [string, number][] },
  { name: "Mehak", role: "Skin & brows", stats: [["Glass skin", 98], ["Brows", 95], ["Calm", 90]] as [string, number][] },
];

export const reviews = [
  { q: "Walked in with box-dye orange, walked out copper. Ria didn't judge me once.", n: "Tanvi K.", s: "Copper Glow Colour" },
  { q: "The glass skin facial really works. My skin looked great for a week.", n: "Meera S.", s: "Glass Skin Facial" },
  { q: "Open till 10, student prices, and they let my dog nap in the lounge. Love this place.", n: "Arjun R.", s: "Wolf Cut" },
];
