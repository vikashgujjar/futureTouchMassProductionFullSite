import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Ojas Ayurvedic Spa: the business behind the website. Shared facts with its landing page, kept here so the website
   never depends on the landing page's code. */

export const p = getPhotos("beauty-salon-09");
export const to = sitePaths("beauty-salon-09");

export const info: SiteInfo = {
  business: "Ojas Ayurvedic Spa",
  legalName: "Ojas Wellness Private Limited",
  industry: "beauty-salons",
  address: "Ojas Tharavad, Princess Street, Fort Kochi, Kerala 682001",
  city: "Kochi",
  phone: "+91 484 221 5566",
  email: "care@ojasayurveda.in",
  hours: [["Every day", "7 am – 8 pm"]],
  updated: "1 December 2026",
  deposit: "Residential retreats are confirmed with a 30% deposit, refundable in full up to 21 days before arrival and transferable to new dates after that.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const therapies = [
  { slug: "abhyanga", n: "Abhyanga", d: "Synchronised four-hand massage with warm herbal oils.", t: "60 min", pr: "₹3,800", photo: p.s.spa },
  { slug: "shirodhara", n: "Shirodhara", d: "A continuous stream of warm oil over the forehead to still the mind.", t: "45 min", pr: "₹4,500", photo: p.s.skin },
  { slug: "udvartana", n: "Udvartana", d: "Invigorating dry-powder massage that tones and detoxifies.", t: "50 min", pr: "₹3,200", photo: p.tall },
  { slug: "mukha-lepam", n: "Mukha Lepam", d: "Kumkumadi face ritual with sandalwood and saffron paste.", t: "40 min", pr: "₹2,600", photo: p.s.color },
];

type Detail = {
  sk: string;
  photo: PhotoData;
  course: string;
  dosha: [number, number, number];
  oil: string;
  herbs: string[];
  steps: [string, string][];
  before: string[];
  after: string[];
  avoid: string;
  faq: [string, string][];
};

export const details: Record<string, Detail> = {
  abhyanga: {
    sk: "अभ्यङ्ग", photo: p.s.spa, course: "Single, or 7 days", dosha: [3, 1, 2], oil: "Ksheerabala taila, cooked in our kitchen",
    herbs: ["Bala root", "Sesame oil", "Cow's milk", "Ashwagandha", "Shatavari", "Licorice"],
    steps: [["Seated oiling", "Warm oil on the crown, ears and soles while you sit on the droni, the wooden therapy table."], ["Four hands", "Two therapists work in mirror image, long strokes toward the heart, at the same pace."], ["Marma points", "Slow pressure on the joints and energy points named in the classical texts."], ["Steam and bath", "A short herbal steam, then a bath with green gram powder instead of soap."]],
    before: ["Eat lightly, at least two hours before", "Wear clothes you don't mind oiling", "Tell us about any injuries"],
    after: ["Keep the oil on for 30 minutes if you can", "Warm water only, no cold showers today", "A simple, warm dinner"],
    avoid: "Not advised during fever, indigestion, or the first three months of pregnancy.",
    faq: [["Why four hands?", "Synchronised strokes stop the body from tracking one pair of hands, so most guests relax much faster."], ["Will my hair be oily?", "Yes, for the rest of the day. We provide herbal powder to wash it out at home."]],
  },
  shirodhara: {
    sk: "शिरोधारा", photo: p.s.skin, course: "7 days, ideally", dosha: [3, 3, 1], oil: "Ksheerabala taila or medicated buttermilk",
    herbs: ["Brahmi", "Sesame oil", "Jatamansi", "Amla", "Vetiver", "Buttermilk"],
    steps: [["Head and shoulder oiling", "A short massage of the scalp, neck and shoulders to settle you on the table."], ["The dhara", "A thin stream of warm oil swings slowly across the forehead from a copper vessel."], ["Stillness", "Twenty-five unbroken minutes, with the oil kept at body temperature throughout."], ["Rest", "Fifteen minutes lying still, then tea in the courtyard before you leave."]],
    before: ["Avoid caffeine on the day", "Don't plan to drive straight after", "Bring a scarf for your hair"],
    after: ["Rest; most guests sleep deeply that night", "Keep the head covered in wind", "Don't wash your hair for 4 hours"],
    avoid: "Not advised with a cold or sinus congestion, or with very low blood pressure.",
    faq: [["Does it help with sleep?", "Many guests tell us they sleep better during a course. It's a relaxation therapy, not a treatment for insomnia."], ["Why seven days?", "Classical practice gives shirodhara as a course. A single session is lovely too."]],
  },
  udvartana: {
    sk: "उद्वर्तन", photo: p.gallery[3], course: "7 to 14 days", dosha: [1, 1, 3], oil: "Kolakulathadi churna, a warm herbal powder",
    herbs: ["Horse gram", "Barley", "Triphala", "Turmeric", "Kola fruit", "Light sesame oil"],
    steps: [["Light oiling", "A thin layer of oil so the powder can grip."], ["Upward strokes", "Brisk, firm strokes against the direction of hair growth, by one or two therapists."], ["Warmth", "The friction warms the skin; most guests find it energising rather than sleepy."], ["Steam and bath", "Herbal steam, then a warm bath."]],
    before: ["Come with an empty stomach or a light breakfast", "Skip body lotion that morning", "Tell us if you have sensitive skin"],
    after: ["Drink warm water through the day", "Light meals, no fried food", "Moisturise if your skin feels dry"],
    avoid: "Not advised on broken or sunburnt skin, or for guests with very dry, Vata-type skin.",
    faq: [["Is it painful?", "It's vigorous but shouldn't hurt. Tell your therapist and they'll soften the pressure."], ["Will it help me lose weight?", "We don't make weight-loss claims. Guests often describe skin that feels smoother and a body that feels lighter."]],
  },
  "mukha-lepam": {
    sk: "मुखलेपम्", photo: p.s.color, course: "Single, or monthly", dosha: [2, 3, 1], oil: "Kumkumadi taila with a fresh herbal paste",
    herbs: ["Saffron", "Sandalwood", "Manjistha", "Licorice", "Rose water", "Kumkumadi oil"],
    steps: [["Cleanse", "Raw milk and green gram powder, no foaming cleansers."], ["Face marma massage", "Kumkumadi oil worked in with slow pressure on the face's marma points."], ["The lepam", "A cool paste of sandalwood, saffron and manjistha, left to set for 15 minutes."], ["Finish", "Removed with rose water and a light layer of oil."]],
    before: ["Come without makeup if you can", "No exfoliating acids for 3 days", "Mention any allergies to saffron or nuts"],
    after: ["Skip makeup for the rest of the day", "Sunscreen if you're going out", "Water and coconut water, not fizzy drinks"],
    avoid: "Not advised on active acne breakouts or broken skin. A patch test is done first.",
    faq: [["Is it suitable for oily skin?", "Yes. The vaidya will adjust the paste: more cooling herbs for oily or sensitive skin."], ["How often?", "Once a month keeps skin calm; a course of five before a wedding is popular."]],
  },
  panchakarma: {
    sk: "पञ्चकर्म", photo: p.gallery[1], course: "7 or 14 nights, residential", dosha: [3, 3, 3], oil: "Medicated ghee, oils and decoctions prescribed for you",
    herbs: ["Medicated ghee", "Dashamoola", "Triphala", "Sesame oil", "Rock salt", "Honey"],
    steps: [["Purva karma", "Several days of internal oiling with medicated ghee, daily abhyanga and steam to prepare the body."], ["The main therapies", "The cleansing therapies the vaidya prescribes for you. Not every guest has all five."], ["Paschat karma", "A gentle return to normal food: rice gruels, then soups, then sattvic meals."], ["Going home", "A written plan for diet, sleep and oils, and two follow-up calls with the vaidya."]],
    before: ["A consultation at least 3 weeks before arrival", "Share recent blood tests and medicines", "Plan time off work; phones are kept to a minimum"],
    after: ["Follow the diet plan for 2–3 weeks", "No alcohol or heavy exercise for 2 weeks", "Keep the follow-up calls"],
    avoid: "Not suitable during pregnancy, or for guests with some heart or kidney conditions. The vaidya will advise at consultation.",
    faq: [["Is Panchakarma medical treatment?", "It's a classical Ayurvedic programme overseen by our vaidya. It complements medical care and doesn't replace it; keep taking prescribed medicines unless your doctor says otherwise."], ["When is the best season?", "Karkidakam, the Kerala monsoon from mid-July to mid-August, is the traditional season. We run retreats all year."]],
  },
};

export const services = [
  ...therapies.map((t) => ({ slug: t.slug, name: t.n, d: t.d, t: t.t, pr: t.pr })),
  { slug: "panchakarma", name: "Panchakarma", d: "The classical five-action programme, over a residential stay in the tharavad.", t: "7–14 nights", pr: "from ₹96,000" },
].map((s) => ({ ...s, ...details[s.slug] }));
export type Service = (typeof services)[number];

export const wings = [
  { n: "North wing", t: "The vaidya's room", d: "Pulse diagnosis and consultations, in the coolest room of the house." },
  { n: "East wing", t: "Four therapy rooms", d: "Facing the morning sun, each with a carved wooden droni." },
  { n: "South wing", t: "The oil kitchen", d: "Where our oils and decoctions are cooked over a slow fire every week." },
  { n: "West wing", t: "Rest verandah", d: "Day beds, herbal tea and a small library for after your therapy." },
];

export const elements = [
  { n: "Space", sk: "Akasha", t: "Unhurried appointments", d: "We never book back to back. Every therapy has fifteen quiet minutes on either side." },
  { n: "Air", sk: "Vayu", t: "Pulse before plan", d: "No therapy is given without a consultation with the vaidya first." },
  { n: "Fire", sk: "Agni", t: "Oils cooked here", d: "Classical oils are prepared in our own kitchen in small weekly batches." },
  { n: "Water", sk: "Jala", t: "Honest advice", d: "If Ayurveda isn't right for what you're facing, we'll say so and suggest a doctor." },
  { n: "Earth", sk: "Prithvi", t: "Herbs we can trace", d: "Most of our herbs come from one family farm near Thrissur." },
];

export const day = [
  { h: 7, t: "Morning yoga", d: "On the courtyard verandah" },
  { h: 9, t: "Consultations", d: "The vaidya's room opens" },
  { h: 12.5, t: "Sattvic lunch", d: "For retreat guests" },
  { h: 15, t: "Afternoon therapies", d: "Abhyanga, shirodhara" },
  { h: 18.5, t: "Sandhya deepam", d: "The evening lamp is lit" },
].map((x) => {
  const a = Math.PI * (1 - (x.h - 6) / 14);
  return { ...x, x: 50 + 44 * Math.cos(a), y: 96 - 88 * Math.sin(a), lx: 50 + 31 * Math.cos(a), ly: 92 - 62 * Math.sin(a), time: `${Math.floor(x.h > 12.99 ? x.h - 12 : x.h)}:${x.h % 1 ? "30" : "00"} ${x.h < 12 ? "am" : "pm"}` };
});

export const seasons = [
  { n: "Vasanta", e: "Spring", m: "Mar – Apr", t: "Udvartana", c: "#9db07a" },
  { n: "Grishma", e: "Summer", m: "May – Jun", t: "Shirodhara", c: "#e0a53a" },
  { n: "Varsha", e: "Monsoon", m: "Jul – Aug", t: "Panchakarma", c: "#8fa7a0", hi: true },
  { n: "Sharad", e: "Autumn", m: "Sep – Oct", t: "Mukha Lepam", c: "#c9603d" },
  { n: "Hemanta", e: "Early winter", m: "Nov – Dec", t: "Abhyanga", c: "#b48a3e" },
  { n: "Shishira", e: "Late winter", m: "Jan – Feb", t: "Abhyanga", c: "#7b5f4c" },
].map((s, i) => {
  const a = ((-90 + i * 60) * Math.PI) / 180;
  return { ...s, x: 50 + 41 * Math.cos(a), y: 50 + 41 * Math.sin(a) };
});

export const doshaNames = ["Vata", "Pitta", "Kapha"];
export const dev = (n: number) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

export const faq: Record<string, [string, string][]> = {
  Consultation: [
    ["Do I need a consultation first?", "Yes, for every new guest. It's 30 minutes with Dr. Menon, costs ₹800, and is adjusted against your first therapy."],
    ["What is nadi pariksha?", "Pulse diagnosis. The vaidya reads the pulse at your wrist and asks about sleep, digestion and routine to understand your constitution."],
    ["Should I bring anything?", "A list of medicines you take and any recent blood tests, especially before a retreat."],
  ],
  Therapies: [
    ["Do therapists treat guests of the same gender?", "Yes. Women are treated by women therapists and men by men, as is traditional in Kerala."],
    ["What do I wear?", "We provide a disposable cotton garment and a robe. Oil can stain, so leave good clothes in the locker."],
    ["Can I have a therapy during my period?", "Most oil therapies are paused during the first three days. Let us know and we'll reschedule without a fee."],
  ],
  Retreats: [
    ["What's included in a retreat?", "Your room, all sattvic meals, daily therapies, medicines, yoga and consultations with the vaidya."],
    ["Can I work during a retreat?", "We'd rather you didn't. Wi-Fi is available in the library, but rooms are kept screen-free."],
    ["How do I reserve?", "After a consultation (in person or by video), we confirm dates with a 30% deposit."],
  ],
  Visiting: [
    ["Is there parking?", "Paid parking near the beach, three minutes' walk away. Taxis and autos can drop you at the gate."],
    ["Can my partner come with me?", "Of course. We have two rooms for couples' abhyanga, side by side."],
    ["How do I cancel?", "Give us 24 hours' notice for therapies and 21 days for retreats for a full refund."],
  ],
};

export const retreats = [
  { d: "3 nights", n: "Rejuvenation", pr: "₹38,000", inc: ["Daily abhyanga", "Sattvic meals", "Morning yoga"] },
  { d: "7 nights", n: "Panchakarma Lite", pr: "₹96,000", inc: ["Vaidya consultations", "Detox therapies", "Herbal medicines"] },
  { d: "14 nights", n: "Complete Panchakarma", pr: "₹1,85,000", inc: ["Full five-action detox", "Personal diet plan", "Post-retreat follow-ups"] },
];

export const team = [
  { n: "Dr. Lakshmi Menon", r: "Resident vaidya · BAMS, MD (Ayurveda)", d: "Reads every new guest's pulse herself and writes each plan by hand." },
  { n: "Anjana Nair", r: "Senior therapist · 16 years", d: "Leads the four-hand abhyanga and trains every new therapist in the house." },
  { n: "Meera Pillai", r: "Oil kitchen & therapies", d: "Cooks the weekly batches of taila and gives our mukha lepam rituals." },
];

export const reviews = [
  { q: "Seven days of shirodhara and I slept like I did as a child. The house itself is half the therapy.", n: "Ananya R.", s: "Shirodhara course" },
  { q: "Dr. Menon spent forty minutes on my consultation and told me honestly what Ayurveda could and couldn't do.", n: "Farah S.", s: "Consultation" },
  { q: "The oil kitchen tour, the courtyard at dusk, the lamp being lit. I've booked Karkidakam again.", n: "Neha & Arjun", s: "Panchakarma retreat" },
];
