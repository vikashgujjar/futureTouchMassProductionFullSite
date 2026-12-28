import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";

/* Maison Velour: the business behind the website. Shared facts with its landing page, kept here so the website never
   depends on the landing page's code. */

export const p = getPhotos("beauty-salon-01");
export const to = sitePaths("beauty-salon-01");

export const info: SiteInfo = {
  business: "Maison Velour",
  legalName: "Velour Hair House LLP",
  industry: "beauty-salons",
  address: "24, Middle Lane, Khan Market, New Delhi 110003",
  city: "New Delhi",
  phone: "+91 98110 44120",
  email: "concierge@maisonvelour.in",
  hours: [["Tuesday – Sunday", "10:00 – 20:00"], ["Monday", "Closed"]],
  updated: "1 December 2026",
};

export const services = [
  {
    slug: "signature-cut", no: "I", name: "Signature Cut & Finish", note: "Consultation, precision cut, wash and editorial blow-dry.", price: "₹3,800", duration: "75 min", photo: p.s.hair,
    standfirst: "A cut designed around how your hair falls on its own, so it looks finished on the third day as well as the first.",
    body: [
      "Every cut begins with your hair dry and unstyled. Your artist watches how it moves, where it parts naturally and how much it lifts at the crown, then asks about your mornings: how long you spend, which tools you own, what you never want to do again.",
      "The cut itself is done in two passes: a structural cut while wet, then a dry refinement once the hair has dropped into place. It takes longer than a standard appointment, which is the point.",
    ],
    quote: "We cut for the way you'll wear it at nine in the morning, not for the photograph at the end.",
    suits: "Anyone changing shape, growing out a style, or tired of cuts that only work after a blow-dry.",
    includes: ["Dry consultation and face-shape reading", "Wash with a scalp massage", "Structural wet cut", "Dry refinement and texturising", "Editorial blow-dry and styling lesson"],
    steps: [["0'", "Consultation", "We look at your hair dry and talk through what you want to change."], ["15'", "Wash", "A clarifying wash and a ten-minute scalp massage."], ["25'", "Cut", "Wet structural cut, then a dry pass to refine the line."], ["60'", "Finish", "Blow-dry, with a short lesson so you can repeat it at home."]],
    aftercare: [["Wait a day", "Leave the first wash for 24 hours so the shape settles."], ["Book ahead", "Short cuts hold for 5–6 weeks, longer ones for 10–12."], ["Heat less", "Use your dryer on medium; the cut does most of the work."]],
    faq: [["Can I bring a reference photo?", "Please do. Your artist will tell you honestly how close your hair can get to it."], ["Do you cut curly hair?", "Yes. Curls are cut dry, curl by curl, and the appointment is 90 minutes."]],
  },
  {
    slug: "couture-colour", no: "II", name: "Couture Colour", note: "Hand-painted balayage, glossing and bond repair.", price: "from ₹9,500", duration: "3 – 4 hours", photo: p.s.color,
    standfirst: "Colour painted by hand for your skin tone and the light you live in, with bond repair built into every step.",
    body: [
      "Our colourists start with a strand test and a conversation about upkeep. Balayage that grows out softly needs fewer visits than a sharp highlight, and we'll tell you which suits your diary as well as your face.",
      "Lightener is applied freehand and mixed with a bond builder from the first stroke. We finish with a gloss to tune the tone, so the colour you leave with is the colour you'll still like in eight weeks.",
    ],
    quote: "The best colour is the one people notice as healthy hair, not as colour.",
    suits: "First-time balayage, colour corrections, and anyone moving from box dye to salon colour.",
    includes: ["Strand test and patch test (48 hours before)", "Freehand balayage or foil work", "Bond repair through every step", "Toning gloss", "Cut-in finish and blow-dry"],
    steps: [["0'", "Strand test", "We test how your hair lifts so there are no surprises."], ["20'", "Painting", "Lightener painted by hand, section by section."], ["120'", "Gloss", "A toner to set the exact shade."], ["180'", "Finish", "Bond treatment, trim and blow-dry."]],
    aftercare: [["Sulphate-free", "Use a sulphate-free shampoo for the first month."], ["Cool water", "Rinse in lukewarm water to keep the gloss longer."], ["Gloss refresh", "Book a 45-minute gloss at 6–8 weeks."]],
    faq: [["Why do I need a patch test?", "To check for a reaction to the colour. It takes five minutes and must be done 48 hours before."], ["Can you lift dark hair to blonde in one visit?", "Sometimes. Often two sessions are kinder to the hair; we'll show you the strand test first."]],
  },
  {
    slug: "bridal-occasion", no: "III", name: "Bridal & Occasion", note: "Trial, hair and HD makeup for the day itself.", price: "from ₹24,000", duration: "Trial + day", photo: p.s.bridal,
    standfirst: "One lead artist from the first trial to the last pin, so the person who knows your face is the one standing beside you on the day.",
    body: [
      "Bridal begins six to eight weeks before the wedding with a full trial: hair and HD makeup under daylight and flash, photographed so you can see how it reads on camera. We note every product and pin so the day is a repeat, not a reinvention.",
      "On the wedding day your lead artist and an assistant arrive at your venue three hours before you need to leave. Touch-up kits are packed for the family member who will look after you between ceremonies.",
    ],
    quote: "The trial is where we make the decisions, so the morning of the wedding is just calm.",
    suits: "Brides and grooms, mothers of the couple, and anyone with an occasion that will be photographed.",
    includes: ["Two-hour trial with photographs", "Lead artist and assistant on the day", "HD and airbrush makeup", "Hair styling and dupatta setting", "Touch-up kit for the day"],
    steps: [["8 wks", "Trial", "Full hair and makeup trial, photographed in daylight."], ["4 wks", "Skin prep", "Optional facial and brow shaping before the day."], ["Day", "Arrival", "We arrive at your venue three hours before departure."], ["Day", "Touch-ups", "Final look checked before every ceremony you book us for."]],
    aftercare: [["Remove gently", "Use an oil cleanser to lift HD makeup the same night."], ["Take out pins slowly", "Start at the nape and work up; we'll show you how."], ["Rest your scalp", "Skip heat styling for two days after."]],
    faq: [["Do you travel outside Delhi?", "Yes, across India and abroad, with travel and stay arranged by the family."], ["How far ahead should I book?", "Six months for wedding season (November to February), three months otherwise."]],
  },
  {
    slug: "skin-rituals", no: "IV", name: "Skin Rituals", note: "Oxygen facials and lymphatic sculpting.", price: "₹5,200", duration: "60 – 90 min", photo: p.s.skin,
    standfirst: "Facials built on touch rather than machines: lymphatic massage, oxygen infusion and a mask chosen on the day.",
    body: [
      "Our skin therapist reads your skin under magnification before choosing anything. Most rituals start with a double cleanse and gentle enzyme exfoliation, followed by twenty minutes of lymphatic drainage that brings down puffiness and defines the jaw.",
      "We finish with an oxygen infusion and a mask matched to what your skin needs that week. No extractions unless you ask, so you can go straight to dinner afterwards.",
    ],
    quote: "Good skin is mostly about circulation and patience. We give it both for an hour.",
    suits: "Tired or dull skin, the week before an event, and anyone who wants results without downtime.",
    includes: ["Skin analysis under magnification", "Double cleanse and enzyme exfoliation", "Lymphatic sculpting massage", "Oxygen infusion", "Mask and SPF finish"],
    steps: [["0'", "Analysis", "We look at your skin closely and ask about your routine."], ["10'", "Cleanse", "Double cleanse and a gentle enzyme peel."], ["25'", "Sculpt", "Twenty minutes of lymphatic massage."], ["50'", "Infuse", "Oxygen infusion, mask and SPF."]],
    aftercare: [["Skip actives", "Avoid retinol and acids for 48 hours."], ["Hydrate", "Drink water through the day; you'll feel the difference."], ["Wear SPF", "Exfoliated skin burns faster for a few days."]],
    faq: [["Is it suitable during pregnancy?", "Yes, with a pregnancy-safe protocol. Please tell us when you book."], ["How often should I come?", "Monthly to maintain, or weekly for four weeks before an event."]],
  },
];

export const team = [
  { name: "Ira Malhotra", role: "Creative Director" },
  { name: "Kiara Sethi", role: "Colour Specialist" },
  { name: "Ananya Rao", role: "Bridal Lead" },
];

export const issues = [
  { year: "2011", line: "Two chairs on Middle Lane", photo: p.gallery[0] },
  { year: "2014", line: "The colour bar opens", photo: p.gallery[1] },
  { year: "2018", line: "A bridal studio upstairs", photo: p.gallery[2] },
  { year: "2021", line: "The skin room", photo: p.gallery[3] },
  { year: "2026", line: "Vol. XII — nine artists", photo: p.gallery[4] },
];

export const rules = [
  ["I", "We consult before we cut.", "Fifteen minutes, every time, even if you've been coming for a decade."],
  ["II", "One guest per artist.", "Your artist isn't running between chairs. The hour is yours."],
  ["III", "Honesty over upselling.", "If your hair can't take a treatment, we say so, and we don't sell it."],
  ["IV", "Quiet is a service.", "No playlist competing with conversation. Phones on silent is optional, but appreciated."],
];

export const extras = [
  ["Gloss refresh", "45 min", "₹2,400"],
  ["Scalp ritual", "30 min", "₹1,800"],
  ["Fringe & neckline", "15 min", "₹600"],
  ["Editorial blow-dry", "45 min", "₹1,600"],
  ["Bond repair treatment", "30 min", "₹2,200"],
  ["Brow shaping & tint", "30 min", "₹1,400"],
];

export const letters: Record<string, [string, string, string][]> = {
  Booking: [
    ["How far ahead should I book?", "Two weeks for cuts, three for colour. Saturdays fill first; Tuesday and Wednesday mornings are the quietest.", "A. Singh, Defence Colony"],
    ["Can I choose my artist?", "Always. If you're new, tell the concierge what you want and we'll suggest the artist best suited to it.", "R. Mehta, Jor Bagh"],
    ["What if I'm running late?", "Call us. Up to 15 minutes we'll keep your full service; beyond that we may shorten it or move you to the next free slot.", "K. Arora, Gurugram"],
  ],
  Colour: [
    ["Why do I need a patch test?", "Colour can cause allergic reactions, even if you've coloured before. The test takes five minutes and must be done 48 hours ahead.", "S. Kapoor, Vasant Vihar"],
    ["Can you fix colour done elsewhere?", "Yes, colour correction is a large part of what we do. Book a consultation first so we can test and price it honestly.", "N. Rao, Noida"],
    ["How long does balayage last?", "Ten to sixteen weeks before you'll want it refreshed, with a gloss in between if you like the tone crisp.", "P. Dutta, Hauz Khas"],
  ],
  Bridal: [
    ["When should I book my trial?", "Six to eight weeks before the wedding, once your outfit colours are fixed.", "M. Khanna, Panchsheel"],
    ["Do you do makeup for the family?", "Yes. We add artists for the family and bridal party; the lead artist stays with the bride.", "T. Bhalla, Chandigarh"],
  ],
  "The house": [
    ["Is there anything I should bring?", "Photographs of hair you love, and of hair you never want again. Both help.", "D. Iyer, Lodhi Colony"],
    ["Do you sell gift vouchers?", "Yes, for any amount or service, valid for twelve months. The concierge can post or email them.", "L. George, Saket"],
    ["Is the salon accessible?", "We're on the first floor without a lift. Tell us when booking and we'll arrange a ground-floor room at our partner studio next door.", "J. Thomas, Greater Kailash"],
  ],
};

export type Service = (typeof services)[number];

export const links = [
  { label: "The House", href: to.about, key: "about" },
  { label: "The Menu", href: to.services, key: "services" },
  { label: "Letters", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

export const reviews = [
  { q: "I came in with a photograph and left with a better idea. Nobody has cut my hair like that in a decade.", n: "Meher J.", r: "Client since 2019" },
  { q: "The colour consultation alone was worth it. Honest about what my hair could take, and what it couldn't.", n: "Devika S.", r: "Balayage & gloss" },
  { q: "Quiet, unhurried, exacting. It feels like a fitting at a couture house, not a salon appointment.", n: "Aarav K.", r: "Precision cut" },
  { q: "Ananya did my trial and my wedding morning. Not one pin moved through three ceremonies.", n: "Simran B.", r: "Bridal, 2025" },
];
