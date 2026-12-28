import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Lumière Skin & Spa: the business behind the website. Shared facts with its landing page, kept here so the website
   never depends on the landing page's code. */

export const p = getPhotos("beauty-salon-07");
export const to = sitePaths("beauty-salon-07");

export const info: SiteInfo = {
  business: "Lumière Skin & Spa",
  legalName: "Lumière Skin Clinic Private Limited",
  industry: "beauty-salons",
  address: "4th floor, Westend Mall, Aundh, Pune 411007",
  city: "Pune",
  phone: "+91 20 6711 2233",
  email: "care@lumiereskin.in",
  hours: [["Monday – Saturday", "10:00 – 20:00"], ["Sunday", "Closed"]],
  updated: "1 December 2026",
  deposit: "A skin analysis costs ₹500, adjusted against your first treatment. Treatment courses paid in advance can be refunded for unused sessions within 6 months of purchase.",
};

export const links = [
  { label: "Treatments", href: to.services, key: "services" },
  { label: "The clinic", href: to.about, key: "about" },
  { label: "Questions", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const treatments = [
  { slug: "hydra-infusion", name: "Hydra Infusion Signature", time: "60 min", price: "₹6,500", desc: "Cleanse, extract and infuse with antioxidants and hyaluronic acid. Zero downtime." },
  { slug: "medical-peel", name: "Chemical Peel (medical)", time: "30 min", price: "₹3,800", desc: "Glycolic, mandelic or salicylic peels chosen for your skin type after analysis." },
  { slug: "rf-microneedling", name: "RF Microneedling", time: "75 min", price: "₹12,000", desc: "Fractional radiofrequency for acne scars, pores and texture. Series of three advised." },
  { slug: "lymphatic-sculpt", name: "Lymphatic Sculpt Massage", time: "50 min", price: "₹4,200", desc: "Manual drainage to de-puff and contour the face, neck and décolletage." },
];

type Protocol = {
  photo: PhotoData;
  depth: 0 | 1 | 2 | 3;
  downtime: string;
  downDays: number;
  sessions: string;
  visible: string;
  lead: string;
  how: string;
  concerns: string[];
  timeline: [string, string][];
  good: string[];
  notFor: string[];
  after: string[];
  faq: [string, string][];
};

export const protocols: Record<string, Protocol> = {
  "hydra-infusion": {
    photo: p.s.skin, depth: 0, downtime: "None", downDays: 0, sessions: "Monthly", visible: "Immediately",
    lead: "A three-step facial that cleanses, extracts and infuses serums at the same time, using gentle vortex suction. Skin looks clearer and plumper the moment you sit up.",
    how: "A spiral-tipped wand loosens and lifts debris from pores while delivering a layer of serum: first a mild acid to exfoliate, then painless suction extraction, then antioxidants and hyaluronic acid. It works on the surface layer only, which is why there's no redness and no downtime.",
    concerns: ["Dull & dehydrated", "Acne & congestion"],
    timeline: [["Day 0", "Skin looks brighter and feels smooth; pores visibly cleaner."], ["Day 3", "Hydration peaks; makeup sits better."], ["Week 2", "Glow settles to a healthier baseline."], ["Week 4", "Time for the next session to maintain results."]],
    good: ["All skin types, including sensitive", "Before events", "Congested, dull or dehydrated skin"],
    notFor: ["Active cold sores", "Open wounds or active rashes", "Within 5 days of waxing the face"],
    after: ["Skip exfoliating acids for 48 hours", "Wear SPF 50 daily", "Keep using a gentle moisturiser"],
    faq: [["Does extraction hurt?", "No. Suction extraction feels like a light tug, much gentler than manual extraction."], ["Can I wear makeup afterwards?", "Yes, though most guests prefer to let their skin show."]],
  },
  "medical-peel": {
    photo: p.s.spa, depth: 1, downtime: "1–3 days", downDays: 3, sessions: "3–6, every 3–4 weeks", visible: "After 1 week",
    lead: "A doctor-selected acid peel to resurface the outer layers of skin, for acne, uneven tone and texture. The strength and acid are chosen after your skin analysis.",
    how: "We use glycolic acid for texture, mandelic acid for sensitive or darker skin, and salicylic acid for acne. The acid loosens the bonds between dead cells in the epidermis so they shed over a few days, revealing smoother, more even skin. Strength is increased gradually across the series.",
    concerns: ["Acne & congestion", "Pigmentation", "Dull & dehydrated"],
    timeline: [["Day 0", "Mild tingling and pinkness for an hour or two."], ["Day 2–3", "Light flaking around the nose and mouth."], ["Week 1", "Smoother texture and fewer breakouts."], ["Week 12", "Clearer, more even tone after a full series."]],
    good: ["Acne and post-acne marks", "Uneven tone and texture", "Oily, congested skin"],
    notFor: ["Pregnancy or breastfeeding (some acids)", "Isotretinoin in the last 6 months", "Recent sunburn"],
    after: ["Don't pick flaking skin", "SPF 50, reapplied every 3 hours outdoors", "No retinoids for 5 days"],
    faq: [["Will I peel a lot?", "Most medical peels cause light flaking, not sheets of peeling. Deeper peels are planned around your diary."], ["Is it safe for Indian skin?", "Yes. We choose acids and strengths that minimise pigmentation risk and prepare the skin for two weeks first."]],
  },
  "rf-microneedling": {
    photo: p.tall, depth: 2, downtime: "2–3 days", downDays: 3, sessions: "3, four weeks apart", visible: "After 4–6 weeks",
    lead: "Fine insulated needles deliver radiofrequency energy into the dermis to rebuild collagen: our most effective treatment for acne scars, enlarged pores and early lines.",
    how: "After a numbing cream, the device places tiny needles at a set depth and releases radiofrequency heat at the tips. This controlled micro-injury tells the dermis to produce new collagen and elastin over the following months, filling scars and tightening pores while the surface heals in days.",
    concerns: ["Fine lines", "Acne & congestion"],
    timeline: [["Day 0", "Redness like a mild sunburn; skin feels warm."], ["Day 2–3", "Redness fades; tiny dots may be visible."], ["Week 6", "First visible firming and smoother scars."], ["Month 6", "Collagen keeps building after the final session."]],
    good: ["Rolling and boxcar acne scars", "Enlarged pores", "Early fine lines and laxity"],
    notFor: ["Pregnancy", "Pacemakers or metal implants in the face", "Active acne breakouts (treated first)"],
    after: ["No makeup for 24 hours", "Gentle cleanser and barrier cream only for 3 days", "Avoid the gym and sauna for 48 hours"],
    faq: [["Does it hurt?", "With numbing cream, most guests rate it 3 out of 10: a warm prickling sensation."], ["Why three sessions?", "Collagen builds in stages. Three sessions a month apart give the most reliable improvement."]],
  },
  "lymphatic-sculpt": {
    photo: p.s.color, depth: 0, downtime: "None", downDays: 0, sessions: "Weekly or as needed", visible: "Immediately",
    lead: "A slow manual massage that moves fluid towards the lymph nodes, reducing puffiness and defining the jaw, cheekbones and neck.",
    how: "Your therapist uses light, rhythmic strokes in a set order, from the collarbones up to the face, to encourage lymph to drain. Gua sha and cold stones finish the treatment. It's relaxing rather than deep, and works best as a regular ritual.",
    concerns: ["Dull & dehydrated", "Fine lines"],
    timeline: [["Day 0", "Visibly less puffy; jaw and cheekbones more defined."], ["Day 1", "Skin looks rested and bright."], ["Week 1", "Effects soften; best maintained weekly."], ["Month 1", "Regular sessions keep puffiness down."]],
    good: ["Morning puffiness", "Tension in the jaw", "Before events and photographs"],
    notFor: ["Active infection or fever", "Recent facial surgery (ask your surgeon)", "Untreated thyroid conditions"],
    after: ["Drink plenty of water", "Avoid salty food that evening", "Try 2 minutes of gua sha at home"],
    faq: [["Is it the same as a facial massage?", "It's lighter and follows the lymph pathways, so it drains rather than kneads."], ["Can I combine it?", "Yes, it's a lovely finish after a hydra infusion facial."]],
  },
};

export const services = treatments.map((t) => ({ ...t, ...protocols[t.slug] }));
export type Service = (typeof services)[number];
export const layers = ["Surface", "Epidermis", "Dermis", "Deep dermis"];
export const concerns = ["Acne & congestion", "Pigmentation", "Fine lines", "Dull & dehydrated"];

export const rooms = [
  { id: "A", name: "Analysis room", note: "3D imaging and consultation", c: "col-span-2 row-span-2" },
  { id: "1", name: "Suite 1", note: "Peels and facials", c: "col-span-2" },
  { id: "2", name: "Suite 2", note: "Energy devices", c: "col-span-2" },
  { id: "L", name: "Quiet lounge", note: "Tea, rest, aftercare chat", c: "col-span-3" },
  { id: "3", name: "Suite 3", note: "Massage and lymphatic", c: "col-span-3" },
];

export const faq: Record<string, [string, string][]> = {
  "First visit": [
    ["Do I need a consultation first?", "Yes. Every first visit starts with a skin scan and a dermatologist consultation, so the plan suits your skin."],
    ["What should I bring?", "A list of products you use and any medication. Arrive without makeup if you can."],
    ["How much does the analysis cost?", "₹500, adjusted against your first treatment."],
  ],
  Treatments: [
    ["How many sessions will I need?", "Most concerns improve visibly in 3–6 sessions spaced 3–4 weeks apart. You'll get a written plan."],
    ["Is there downtime?", "Hydrating and massage treatments have none. Peels and microneedling can leave redness for 1–3 days."],
    ["Are treatments safe for darker skin?", "Yes. Protocols and device settings are chosen for Indian skin, with extra care around pigmentation."],
  ],
  Safety: [
    ["Who performs the treatments?", "Certified therapists, under a plan written and reviewed by our dermatologists."],
    ["Can I have treatments while pregnant?", "Some, not all. Tell us when you book and the doctor will adjust your plan."],
  ],
  Payments: [
    ["Do you offer treatment packages?", "Yes, courses of 3 or 6 sessions at a lower price per session."],
    ["Can I get a refund on a package?", "Unused sessions can be refunded within 6 months of purchase."],
  ],
};

export const team = [
  { n: "Dr. Neha Deshpande", r: "MD Dermatology · Founder", c: "14 years in practice" },
  { n: "Dr. Anjali Joshi", r: "Aesthetic physician", c: "9 years in practice" },
  { n: "Shalini Rao", r: "Lead skin therapist", c: "Internationally certified" },
];

export const reviews = [
  { q: "Three sessions of RF microneedling and my acne scars are genuinely softer. The written plan made it easy to stick with.", n: "Priyanka M.", s: "RF Microneedling" },
  { q: "The skin scan showed me exactly what was going on. No upselling, just a clear plan and honest timelines.", n: "Aditi K.", s: "Skin analysis" },
  { q: "I book the lymphatic sculpt before every big meeting. Twenty minutes in, my jaw looks like it did at twenty-five.", n: "Rhea S.", s: "Lymphatic Sculpt" },
];
