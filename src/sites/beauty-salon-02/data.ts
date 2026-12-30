import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";

/* Bloom & Bare: the business behind the website. Shared facts with its landing page, kept here so the website never
   depends on the landing page's code. */

export const p = getPhotos("beauty-salon-02");
export const to = sitePaths("beauty-salon-02");

type Detail = {
  duration: string;
  season: string;
  standfirst: string;
  body: [string, string];
  ingredients: [string, string][];
  includes: string[];
  steps: [string, string][];
  aftercare: [string, string][];
  faq: [string, string][];
};

export const info: SiteInfo = {
  business: "Bloom & Bare",
  legalName: "Bloom & Bare Studio LLP",
  industry: "beauty-salons",
  address: "12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
  city: "Bengaluru",
  phone: "+91 80 4123 7788",
  email: "hello@bloomandbare.in",
  hours: [["Wednesday – Monday", "10 am – 7 pm"], ["Tuesday", "Closed"]],
  updated: "1 December 2026",
  deposit: "We don't take deposits for rituals. Couples rituals are confirmed by phone.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const rituals = [
  { slug: "botanical-cut", name: "Botanical Cut", desc: "A slow, dry-cut ritual that follows your natural fall.", price: "₹2,200", photo: p.s.hair },
  { slug: "plant-gloss-colour", name: "Plant Gloss Colour", desc: "Ammonia-free tints and herbal glosses for soft, lived-in tone.", price: "₹4,800", photo: p.s.color },
  { slug: "clean-facial", name: "Clean Facial", desc: "Cold-pressed oils, gua sha and a hydrating clay mask.", price: "₹3,400", photo: p.s.skin },
  { slug: "rose-oud-massage", name: "Rose & Oud Massage", desc: "Seventy minutes of warm-oil bodywork to quiet the nervous system.", price: "₹4,200", photo: p.s.spa },
];

export const details: Record<string, Detail> = {
  "botanical-cut": {
    duration: "90 min",
    season: "8–10 weeks",
    standfirst: "A slow, dry cut that follows the way your hair already wants to fall, finished with a rinse of hibiscus and bhringraj.",
    body: [
      "We start with your hair as it is on an ordinary day: no blow-dry, no product. Your stylist sections it by hand and cuts it dry, strand group by strand group, so the shape follows your natural fall, curl pattern and cowlicks instead of fighting them.",
      "Afterwards comes a warm hibiscus and bhringraj rinse, a five-minute scalp massage with cold-pressed coconut oil and an air-dry finish under the skylight. Most guests leave with hair that needs less styling than before.",
    ],
    ingredients: [["Hibiscus", "Softens and adds slip for easier detangling"], ["Bhringraj", "A traditional scalp tonic, massaged in warm"], ["Coconut oil", "Cold-pressed in Kerala, used sparingly at the ends"]],
    includes: ["Hair and scalp reading", "Dry cut, section by section", "Hibiscus and bhringraj rinse", "Five-minute scalp massage", "Air-dry or diffuse finish"],
    steps: [["Seed", "We look at your hair dry and ask how you wear it day to day."], ["Sprout", "The cut, done dry so we can see every curl and wave settle."], ["Leaf", "A warm botanical rinse and slow scalp massage at the basin."], ["Bloom", "Air-dry finish, and a note on how to repeat it at home."]],
    aftercare: [["Skip the heat", "Let it dry on its own for the first few days to see the real shape."], ["Rinse cool", "End every wash with cool water to keep the cuticle smooth."], ["Oil the ends", "Two drops of oil on damp ends, never the roots."]],
    faq: [["Do you cut curly and coily hair?", "Yes, and dry cutting suits curls best. Tell us your curl type when you book so we leave enough time."], ["Will you blow-dry my hair?", "Only if you ask. Most guests prefer to see the cut fall naturally."]],
  },
  "plant-gloss-colour": {
    duration: "2 – 2½ hours",
    season: "6–8 weeks",
    standfirst: "Ammonia-free tints and herbal glosses for soft, lived-in tone that grows out gently and leaves hair shinier than before.",
    body: [
      "Our colour is ammonia-free and mixed with plant oils, so there's no sharp smell and much less stress on the hair. It won't lift hair by many shades, and we'll tell you honestly if the change you want needs a different approach.",
      "What it does beautifully: blending greys, deepening or warming a brunette, and adding a glassy gloss to faded ends. Every colour starts with a patch test at least 48 hours before, which takes five minutes at the studio.",
    ],
    ingredients: [["Amla", "Rich in antioxidants; helps colour look glossy"], ["Argan oil", "Mixed into the tint so hair stays soft"], ["Rose water", "A gentle final rinse that closes the cuticle"]],
    includes: ["Patch test at least 48 hours before", "Colour consultation and swatches", "Ammonia-free root or all-over colour", "Herbal gloss for the lengths", "Rinse, condition and soft finish"],
    steps: [["Seed", "Patch test and a swatch match in daylight by the window."], ["Sprout", "Tint applied root to tip, mixed fresh for you."], ["Leaf", "A herbal gloss sits on the lengths while you rest."], ["Bloom", "A rose-water rinse and a soft finish."]],
    aftercare: [["Wait 48 hours", "Leave your first wash for two days so the colour settles."], ["Go sulphate-free", "A gentle shampoo keeps the tone from fading."], ["Book a gloss", "A quick gloss at four weeks keeps the shine."]],
    faq: [["Will it cover my greys?", "Our tints blend and soften grey beautifully. Full coverage of very resistant grey may need a second session."], ["Can I go much lighter?", "Plant-gloss colour won't lift dark hair by many shades. We'll suggest the kindest way to get there."]],
  },
  "clean-facial": {
    duration: "75 min",
    season: "Monthly",
    standfirst: "Cold-pressed oils, gua sha and a hydrating clay mask, tailored to what your skin needs on the day.",
    body: [
      "Your therapist starts by looking at your skin under a soft lamp and asking about your routine, water intake and sleep. The facial is built from there: an oil cleanse, a gentle enzyme exfoliation, steam if your skin likes it, and extractions only where they're needed.",
      "The middle of the ritual is twenty minutes of gua sha and facial massage to move fluid and release a tight jaw. We finish with a clay mask mixed to order and a light layer of serum and sunscreen.",
    ],
    ingredients: [["Multani mitti", "A cooling clay mixed fresh for oily zones"], ["Kashmiri saffron", "Steeped in milk for a brightening mask"], ["Aloe vera", "Grown on our terrace and used the same day"]],
    includes: ["Skin reading and routine chat", "Oil cleanse and enzyme exfoliation", "Gentle extractions if needed", "Twenty minutes of gua sha massage", "Clay mask, serum and sunscreen"],
    steps: [["Seed", "A skin reading and a double cleanse."], ["Sprout", "Enzyme exfoliation and gentle steam."], ["Leaf", "Gua sha and facial massage for twenty minutes."], ["Bloom", "Clay mask mixed to order, then serum and sunscreen."]],
    aftercare: [["Skip actives", "No retinoids or acids for 48 hours."], ["Wear sunscreen", "Fresh skin burns more easily for a day or two."], ["Drink water", "It helps the massage do its work."]],
    faq: [["Is it suitable for sensitive skin?", "Yes. Tell us about sensitivities when you book and we'll skip steam and choose the gentlest clay."], ["Can I wear makeup afterwards?", "We'd suggest waiting until the next morning so your skin can breathe."]],
  },
  "rose-oud-massage": {
    duration: "70 min",
    season: "As needed",
    standfirst: "Seventy minutes of warm-oil bodywork with rose and a whisper of oud, designed to quiet a busy nervous system.",
    body: [
      "The room is warmed before you arrive and the oil is heated to body temperature. Your therapist uses long, slow strokes from the back to the feet, with medium pressure unless you ask for more or less. There's no music unless you want it.",
      "We close with a short scalp and face massage and leave you to rest with a cup of tulsi tea. Many guests book this monthly as a reset after a long stretch of work.",
    ],
    ingredients: [["Rose otto", "Steam-distilled petals, calming and softly floral"], ["Oud", "A single drop per bottle, warm and grounding"], ["Sesame oil", "The traditional base, warmed before use"]],
    includes: ["Pressure and focus-area chat", "Warm-oil full-body massage", "Scalp and face massage", "Rest in the quiet room", "Tulsi tea afterwards"],
    steps: [["Seed", "We talk about pressure, focus areas and anything to avoid."], ["Sprout", "Back, shoulders and neck with warm sesame and rose oil."], ["Leaf", "Legs and feet, then arms and hands."], ["Bloom", "Scalp and face, then rest with tulsi tea."]],
    aftercare: [["Leave the oil", "Let it soak in for a few hours before showering."], ["Go slowly", "Give yourself a quiet hour if you can."], ["Hydrate", "Warm water or herbal tea for the rest of the day."]],
    faq: [["Can I book during pregnancy?", "From the second trimester, yes. We switch to a pregnancy-safe oil and side-lying support."], ["Can couples book together?", "Our room fits two tables. Call us to book a couples ritual."]],
  },
};

export const growth = [
  ["2016", "A balcony in Domlur", "Meera mixes hibiscus rinses and aloe masks for friends on weekends.", p.gallery[0]],
  ["2018", "The first chair", "A rented chair in a friend's salon and a waiting list by word of mouth.", p.gallery[1]],
  ["2021", "Our own studio", "Two rooms on 12th Main, a skylight and a terrace garden for aloe and tulsi.", p.gallery[2]],
  ["2023", "The refill bar", "Every product we sell can be refilled. Most guests never buy a second bottle.", p.gallery[3]],
  ["2026", "Seven of us", "Four stylists, two therapists and one very patient studio manager.", p.gallery[4]],
] as const;

export const leaveOut = ["Parabens", "Sulphates", "Ammonia", "Synthetic fragrance", "Microplastics", "Animal testing", "Single-use foils", "Rushing"];

export const addOns = [
  ["Scalp oiling", "20 min", "₹800"],
  ["Hand & foot balm ritual", "30 min", "₹1,200"],
  ["Brow shaping with thread", "15 min", "₹350"],
  ["Hibiscus hair mask", "25 min", "₹950"],
  ["Under-eye cooling pads", "15 min", "₹600"],
  ["Gua sha lesson to take home", "20 min", "₹700"],
];

export const questions: Record<string, [string, string][]> = {
  "Booking": [
    ["How do I book?", "Online through our booking form, on WhatsApp or by phone. We confirm every booking on WhatsApp within the hour."],
    ["What is your cancellation policy?", "Reschedule or cancel free up to 24 hours before. Later changes are charged at 50% so we can pay the therapist who kept the slot."],
    ["I'm running late. What now?", "Message us. We'll fit in as much as we can without rushing, or move you to the next free slot."],
  ],
  "Ingredients": [
    ["Are your products vegan?", "Our house oils, masks and rinses are vegan and cruelty-free. Every ingredient is listed on the treatment card you take home."],
    ["I have allergies. Is that OK?", "Tell us when you book. We'll patch-test, swap ingredients or suggest a different ritual."],
    ["Do you sell the products you use?", "Yes, at our refill bar. Bring your bottle back and we refill it at a lower price."],
  ],
  "Colour": [
    ["Do I need a patch test?", "Yes, for every colour service, at least 48 hours before. It takes five minutes at the studio."],
    ["Can plant colour lighten dark hair?", "Only by a shade or two. We'll suggest the gentlest route if you want a bigger change."],
  ],
  "Body & skin": [
    ["Can I book while pregnant?", "Yes, from the second trimester. We'll switch to our pregnancy-safe ritual with side-lying support."],
    ["What should I do before a facial?", "Skip retinoids and exfoliating acids for 48 hours and arrive with clean skin if you can."],
  ],
};

export const services = rituals.map((r) => ({ ...r, ...details[r.slug] }));
export type Service = (typeof services)[number];

export const team = [
  { name: "Meera Krishnan", role: "Founder · colour", bio: "Started the balcony garden. Still mixes every gloss by hand." },
  { name: "Tanvi Rao", role: "Senior stylist", bio: "Specialises in dry cutting for curls and coils." },
  { name: "Lakshmi Iyer", role: "Skin therapist", bio: "Trained in Kerala massage and gua sha." },
];

export const reviews = [
  { q: "The only salon where I've fallen asleep during a haircut. My curls have never looked healthier.", n: "Ritika S.", s: "Botanical Cut" },
  { q: "Finally a colour that doesn't smell like chemicals. The plant gloss gave me the softest brunette.", n: "Ankita M.", s: "Plant Gloss Colour" },
  { q: "The rose & oud massage is the reset button I book every month now.", n: "Farah K.", s: "Rose & Oud Massage" },
];

/** Botanical names for the specimen labels. */
export const latin: Record<string, string> = {
  Hibiscus: "Hibiscus rosa-sinensis",
  Bhringraj: "Eclipta prostrata",
  "Coconut oil": "Cocos nucifera",
  Amla: "Phyllanthus emblica",
  "Argan oil": "Argania spinosa",
  "Rose water": "Rosa × damascena",
  "Multani mitti": "Fuller's earth",
  "Kashmiri saffron": "Crocus sativus",
  "Aloe vera": "Aloe barbadensis",
  "Rose otto": "Rosa × damascena",
  Oud: "Aquilaria malaccensis",
  "Sesame oil": "Sesamum indicum",
};
