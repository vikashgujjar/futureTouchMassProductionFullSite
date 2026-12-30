import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Kolor Kustoms: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-08");
export const to = sitePaths("auto-workshop-08");

export const info: SiteInfo = {
  business: "Kolor Kustoms",
  legalName: "Kolor Kustoms",
  industry: "car-workshops",
  address: "B-48, Mayapuri Industrial Area Phase II, New Delhi 110064",
  city: "New Delhi",
  phone: "+91 98110 77099",
  email: "booth@kolorkustoms.in",
  hours: [["Booth & studio", "Mon – Sat, 10 am – 7 pm"], ["Colour consultations", "By appointment"]],
  updated: "1 December 2026",
  deposit: "Resprays and wraps begin with a 30% advance once you approve the mock-up and quote, a further 40% when the car goes into the booth, and the balance on delivery.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  code: string;
  name: string;
  from: string;
  days: string;
  color: string;
  photo: PhotoData;
  line: string;
  lead: string;
  spec: [string, string][];
  includes: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "full-respray", code: "KK-S1", name: "Full respray", from: "₹65,000", days: "7 – 12 days", color: "#ff2e93", photo: p.s.paint,
    line: "Strip, prime, base and three coats of clear, wet-sanded to a mirror.",
    lead: "A respray is only as good as what's under it. Panels come off, old paint is sanded or stripped to bare metal where it needs to be, and the body is primed and block-sanded dead flat before a single coat of colour goes on in our downdraft booth.",
    spec: [["Gloss, hatchback", "₹65,000+"], ["Satin", "₹78,000+"], ["Matte", "₹82,000+"], ["Colour-shift", "₹1,25,000+"]],
    includes: ["Panels removed, not masked", "Epoxy primer and high-build filler", "Base coats at a controlled 22°C", "Three coats of clear, wet-sanded and polished"],
    steps: [["Strip", "Panels off, old paint sanded or chemically stripped to bare metal where needed."], ["Prime", "Epoxy primer and high-build filler, block-sanded dead flat."], ["Colour", "Base coats laid in our downdraft booth at a controlled 22°C."], ["Clear", "Three coats of clear, wet-sanded and polished to a mirror."]],
    faq: [["Do you paint door shuts and under the bonnet?", "For a colour change, yes, it's included. For a same-colour respray it's optional."], ["Will it need re-registering?", "A colour change must be updated on your registration certificate. We'll tell you exactly what to do."]],
  },
  {
    slug: "candy-chameleon", code: "KK-S2", name: "Candy & colour-shift", from: "₹1,25,000", days: "10 – 14 days", color: "#7b2cff", photo: p.s.oil,
    line: "Candy layers and colour-shift pearls that change with every angle of light.",
    lead: "Candy finishes are built in translucent layers over a metallic base, so light passes through the colour and bounces back. Colour-shift pearls flip between two or three hues as you walk round the car. Both take patience and a steady gun; both stop traffic.",
    spec: [["Base", "Metallic or pearl ground coat"], ["Mid-coat", "Translucent candy or shift pearl"], ["Clear", "Three coats, UV-stable"], ["Test panel", "Sprayed for your approval first"]],
    includes: ["Test panel sprayed and shown in daylight", "Metallic or pearl ground coat", "Candy or colour-shift layers", "UV-stable clear, polished"],
    steps: [["Design", "Colour mock-up and a sprayed test panel."], ["Ground", "Metallic base laid evenly."], ["Layer", "Candy or pearl coats built up slowly."], ["Clear", "UV-stable clear and polish."]],
    faq: [["Can candy be repaired if it's scratched?", "Yes, but it's harder to blend than solid colours, which is why we keep your exact formula on file."], ["Does colour-shift look good on any car?", "Best on cars with strong curves, where the colour has somewhere to change. We'll show you on a mock-up first."]],
  },
  {
    slug: "vinyl-wraps", code: "KK-S3", name: "Vinyl wraps", from: "₹65,000", days: "3 – 4 days", color: "#00e5ff", photo: p.gallery[1],
    line: "Gloss, satin, matte and chrome wraps that protect the paint underneath.",
    lead: "A wrap changes the colour without changing the paint, and comes off when you're ready for something else. We use cast vinyl, remove trim and handles to tuck the edges, and post-heat every stretch so it stays put through Delhi summers.",
    spec: [["Finishes", "Gloss, satin, matte, chrome"], ["Film", "Cast vinyl"], ["Edges", "Trim removed and tucked"], ["Removal", "Clean, when you want a change"]],
    includes: ["Paint decontaminated before wrapping", "Handles and trim removed", "Edges tucked and post-heated", "Care guide and a free check after a month"],
    steps: [["Prep", "Wash, clay and panel wipe."], ["Remove", "Handles, badges and trim off."], ["Wrap", "Vinyl laid, edges tucked, post-heated."], ["Refit", "Trim back on; final inspection."]],
    faq: [["Will a wrap damage my paint?", "Not if the paint is factory or properly cured. Wraps actually protect it from stone chips and sun."], ["How long does a wrap last?", "Three to five years with care, longer for cars kept out of the sun."]],
  },
  {
    slug: "custom-graphics", code: "KK-S4", name: "Custom graphics", from: "₹18,000", days: "2 – 6 days", color: "#c6ff00", photo: p.gallery[5],
    line: "Livery, pinstripes and airbrush art, drawn for your car.",
    lead: "From a single hand-pulled pinstripe to a full race livery, graphics are drawn on a scan of your car's shape so they flow over its lines. We paint them, airbrush them or print them on vinyl, whichever suits the design.",
    spec: [["Livery", "Printed or painted"], ["Pinstripes", "Hand-pulled with a sword brush"], ["Airbrush", "Freehand art"], ["Design", "Drawn on your car's outline"]],
    includes: ["Design drawn on your car's outline", "Two rounds of changes", "Painted, airbrushed or printed", "Clear-coated where painted"],
    steps: [["Brief", "Your idea, references and budget."], ["Draw", "Design on your car's outline."], ["Apply", "Painted, airbrushed or printed vinyl."], ["Seal", "Cleared or laminated for protection."]],
    faq: [["Can you copy a famous livery?", "We'll design something inspired by an era or a style, but we don't reproduce other teams' or brands' liveries."], ["Can graphics be removed later?", "Vinyl ones, yes. Painted graphics are permanent."]],
  },
  {
    slug: "colour-matched-repair", code: "KK-S5", name: "Colour-matched repair", from: "₹6,500 per panel", days: "1 – 3 days", color: "#ff6b1a", photo: p.gallery[4],
    line: "Scratches and dents repaired and blended so you can't see where the repair ends.",
    lead: "Even a factory colour fades differently on every car. We read your paint with a spectrophotometer, mix the toners on the scale to match your car as it is today, spray test cards in daylight, and blend into the neighbouring panels.",
    spec: [["Reading", "Spectrophotometer"], ["Mixing", "Weighed toner by toner"], ["Check", "Test cards in daylight"], ["Blend", "Into neighbouring panels"]],
    includes: ["Colour read from your car", "Toners weighed and test cards sprayed", "Dents repaired and primed", "Blended and polished"],
    steps: [["Read", "Spectrophotometer reading of your paint."], ["Mix", "Toners weighed on the scale."], ["Test", "Cards sprayed and checked in daylight."], ["Blend", "Sprayed and blended into neighbours."]],
    faq: [["Can you match an old faded colour?", "Yes. We match your car as it is now, not the factory chip, so the repair doesn't stand out."], ["Do you handle insurance claims?", "Yes. We share photos and estimates with your insurer."]],
  },
];

export const chips: { n: string; c: string; code: string }[] = [
  { n: "Hot Magenta", c: "#ff2e93", code: "KK-101" },
  { n: "Cyber Cyan", c: "#00e5ff", code: "KK-114" },
  { n: "Acid Lime", c: "#c6ff00", code: "KK-122" },
  { n: "Sunset Orange", c: "#ff6b1a", code: "KK-137" },
  { n: "Ultra Violet", c: "#7b2cff", code: "KK-145" },
  { n: "Candy Apple", c: "#d3002c", code: "KK-150" },
  { n: "Midnight Pearl", c: "#1c2541", code: "KK-163" },
  { n: "Battleship Grey", c: "#8a8d8f", code: "KK-171" },
];

export const formulas: { n: string; c: string; toners: [string, number, string][] }[] = [
  { n: "Hot Magenta", c: "#ff2e93", toners: [["Magenta", 612, "#e0007a"], ["Bright red", 214, "#e8202a"], ["White", 98, "#f4f4f4"], ["Binder", 76, "#d9d4c7"]] },
  { n: "Cyber Cyan", c: "#00e5ff", toners: [["Phthalo blue", 344, "#0062b8"], ["Green shade", 268, "#00a57a"], ["White", 312, "#f4f4f4"], ["Binder", 76, "#d9d4c7"]] },
  { n: "Sunset Orange", c: "#ff6b1a", toners: [["Orange", 540, "#ff6a00"], ["Yellow", 236, "#ffc400"], ["Bright red", 148, "#e8202a"], ["Binder", 76, "#d9d4c7"]] },
];

export const builds: { photo: PhotoData; t: string; s: string }[] = [
  { photo: p.s.paint, t: "Yellow vintage coupé", s: "Full nut-and-bolt respray" },
  { photo: p.gallery[0], t: "Liquid black", s: "5-layer gloss clear + correction" },
  { photo: p.gallery[5], t: "Yellow custom build", s: "Custom graphics & livery" },
  { photo: p.gallery[3], t: "Candy red", s: "Candy over a metallic base" },
];

export const reviews: [string, string, string][] = [
  ["Took my boring silver hatch to a chameleon purple. People stop me at signals now.", "Aditi", "#7b2cff"],
  ["Matched a 20-year-old factory colour perfectly. You can't see where the repair ends.", "Karan", "#00b8d4"],
  ["Matte black on the bike tank and fenders. Flawless, zero orange peel.", "Sid", "#7ea300"],
];

export const team = [
  { n: "Kabir Malhotra", r: "Founder · painter", photo: p.team[0] },
  { n: "Simran Kaur", r: "Colour matcher & mixing room", photo: p.team[2] },
];

export const faq: Record<string, [string, string][]> = {
  "Colour & quotes": [
    ["How do I get a quote?", "Send photos of your car and your colour idea. We reply with a digital mock-up and a fixed quote within 48 hours."],
    ["Can I see the colour before you paint?", "Yes. We spray a test panel and show it to you in daylight before the car goes into the booth."],
    ["How many colours can you mix?", "Over 2,400 factory and custom codes, mixed in-house on the scale."],
  ],
  "Respray or wrap?": [
    ["Which is better, a respray or a wrap?", "A respray is permanent and the deepest finish; a wrap is reversible and protects the paint. We'll help you choose."],
    ["Do I need to update my RC after a colour change?", "Yes, a permanent colour change must be recorded on your registration certificate. Ask us and we'll explain the steps."],
  ],
  "In the booth": [
    ["How long will you keep my car?", "From 3–4 days for a wrap to 7–14 days for a respray or candy finish."],
    ["Do you do bikes?", "Yes: tanks, fenders and full frames, in any finish we offer for cars."],
  ],
};
