import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";

/* Studio Kesh: the business behind the website. Shared facts with its landing page, kept here so the website never
   depends on the landing page's code. */

export const p = getPhotos("beauty-salon-03");
export const to = sitePaths("beauty-salon-03");

type Spec = {
  group: "Cut" | "Colour" | "Care";
  upkeep: string;
  suits: string;
  lead: string;
  text: string;
  phases: [string, number, string][];
  includes: string[];
  after: string[];
  faq: [string, string][];
};

export const info: SiteInfo = {
  business: "Studio Kesh",
  legalName: "Kesh Hair Studio Private Limited",
  industry: "beauty-salons",
  address: "14 Chapel Road, Bandra West, Mumbai 400050",
  city: "Mumbai",
  phone: "+91 22 2642 1414",
  email: "desk@studiokesh.in",
  hours: [["Tuesday – Sunday", "10 am – 9 pm"], ["Monday", "Closed"]],
  updated: "1 December 2026",
  deposit: "Balayage and keratin bookings are held with a deposit of 20% of the service price, taken when you book and deducted from the final bill. Other services need no deposit.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const index = [
  { slug: "precision-cut", n: "01", s: "Precision cut", d: "45 min", price: "₹1,600", photo: p.s.hair },
  { slug: "restyle-reshape", n: "02", s: "Restyle & reshape", d: "75 min", price: "₹2,400", photo: p.tall },
  { slug: "global-colour", n: "03", s: "Global colour", d: "120 min", price: "₹5,200", photo: p.s.color },
  { slug: "balayage", n: "04", s: "Balayage", d: "180 min", price: "₹8,900", photo: p.gallery[0] },
  { slug: "keratin-smoothing", n: "05", s: "Keratin smoothing", d: "150 min", price: "₹7,500", photo: p.gallery[1] },
  { slug: "scalp-facial", n: "06", s: "Scalp facial", d: "40 min", price: "₹1,800", photo: p.s.skin },
];

export const specs: Record<string, Spec> = {
  "precision-cut": {
    group: "Cut",
    upkeep: "Every 6–8 weeks",
    suits: "Keeping a shape you already like, sharper.",
    lead: "The same shape, cleaner. We refine the line, remove weight where it collapses and check the cut in movement before you leave.",
    text: "A precision cut is for hair that's already in a shape you like. We cut dry or wet depending on texture, take out bulk where it sits flat, and square up the perimeter. The last five minutes are spent watching it move: we ask you to shake your head, tuck it behind your ears and part it the other way.",
    phases: [["Consult", 10, "Hair dry. Growth patterns, density, daily routine."], ["Wash", 8, "Cleanse matched to scalp and porosity."], ["Cut", 20, "Sectioned cut, wet or dry by texture."], ["Check", 7, "Movement test, detail work, finish."]],
    includes: ["Dry consultation", "Wash and condition", "Precision cut", "Rough-dry finish", "Two-minute styling routine"],
    after: ["First wash after 24 hours", "Use a pea-sized amount of cream, not more", "Book your next cut before you leave"],
    faq: [["Do you take walk-ins?", "Only when a stylist is free, which is rare on weekends. Booking takes 30 seconds."], ["Can I choose wet or dry cutting?", "Yes. We'll recommend one, but it's your hair."]],
  },
  "restyle-reshape": {
    group: "Cut",
    upkeep: "Then every 6–10 weeks",
    suits: "A change of shape: long to bob, adding a fringe, growing out layers.",
    lead: "A new shape, designed from scratch around your face, your growth patterns and how much time you'll actually spend on it.",
    text: "A restyle is a longer appointment because the first fifteen minutes are drawing, not cutting. We look at your face from the front and side, map the cowlicks, and show you sketches or references before the scissors come out. Then we cut in stages, checking the shape dry before we commit to the final line.",
    phases: [["Consult", 15, "Face shape, references, two or three options."], ["Wash", 10, "Cleanse and condition."], ["Cut", 35, "Structure first, then the line, then detail."], ["Teach", 15, "Blow-dry and a lesson to repeat it."]],
    includes: ["Extended consultation with references", "Wash and condition", "Restructure cut", "Blow-dry finish", "Styling lesson and product advice"],
    after: ["Give the new shape a week before judging it", "Return within 2 weeks for a free tweak if needed", "Photograph it on day one for your next stylist visit"],
    faq: [["What if I don't like it?", "Come back within 14 days and we'll adjust it free of charge."], ["Can I bring photos?", "Please do. We'll tell you how close your hair can get."]],
  },
  "global-colour": {
    group: "Colour",
    upkeep: "Roots every 4–6 weeks",
    suits: "One even colour from root to tip, including full grey coverage.",
    lead: "One colour, root to tip, matched under daylight and finished with a gloss so it reads rich rather than flat.",
    text: "We match the shade by the window, not under salon lights, and mix it for your hair's porosity so the ends don't grab darker than the roots. Grey coverage is checked at 20 minutes. Every colour starts with a patch test at least 48 hours before.",
    phases: [["Match", 15, "Daylight shade match and strand check."], ["Apply", 25, "Roots first, then lengths."], ["Develop", 35, "Timed, checked at 20 minutes."], ["Gloss", 45, "Rinse, gloss, condition and finish."]],
    includes: ["Patch test (48 hours before)", "Daylight shade match", "Root-to-tip colour", "Clear gloss", "Blow-dry finish"],
    after: ["Wait 48 hours before washing", "Sulphate-free shampoo only", "Cool rinse to hold the tone"],
    faq: [["Will it cover 100% grey?", "Yes, with a permanent shade. Resistant grey may need a pre-softener, which we'll add at no charge."], ["How long does it last?", "The colour lasts; the roots show at four to six weeks depending on growth."]],
  },
  "balayage": {
    group: "Colour",
    upkeep: "Gloss at 8 weeks, refresh at 4–6 months",
    suits: "Soft, sun-placed lightness that grows out without a hard line.",
    lead: "Lightness painted by hand where the sun would put it, so the regrowth blends and you can go months between visits.",
    text: "Balayage is freehand: no foils, no stripes. We paint the surface where light naturally hits, keep the root soft and lift slowly with a bond builder so the hair stays strong. A toner sets the final shade, warm or cool to suit your skin.",
    phases: [["Consult", 15, "References, budget, maintenance plan."], ["Paint", 60, "Freehand sections with bond builder."], ["Lift", 45, "Processing, checked every 10 minutes."], ["Tone", 60, "Rinse, toner, treatment and finish."]],
    includes: ["Patch and strand test", "Freehand balayage", "Bond builder throughout", "Toner", "Treatment and blow-dry"],
    after: ["Purple shampoo once a week if cool-toned", "Heat protection, every time", "Book a gloss at eight weeks"],
    faq: [["Can I go from black to blonde in one visit?", "Rarely, and not kindly. We'll plan two or three sessions."], ["Is it suitable for short hair?", "Yes, down to a chin-length bob."]],
  },
  "keratin-smoothing": {
    group: "Care",
    upkeep: "Lasts 3–5 months",
    suits: "Frizz, humidity and long blow-dry times. Not for poker-straight results.",
    lead: "Formaldehyde-free smoothing that cuts frizz and blow-dry time in Mumbai humidity, while keeping natural movement.",
    text: "We use a formaldehyde-free keratin system that smooths the cuticle rather than flattening the hair. Expect softer, shinier hair that dries in half the time, with some wave still there. It's sealed with a flat iron at a temperature set for your hair's condition.",
    phases: [["Wash", 15, "Clarifying wash to open the cuticle."], ["Apply", 30, "Keratin applied section by section."], ["Dry", 45, "Blow-dried in completely."], ["Seal", 60, "Flat iron seal, temperature by condition."]],
    includes: ["Clarifying wash", "Formaldehyde-free keratin", "Blow-dry", "Iron seal", "Aftercare shampoo sample"],
    after: ["You can wash the same day with our system", "Sulphate-free shampoo to extend the result", "Avoid chlorine for two weeks"],
    faq: [["Is it safe during pregnancy?", "We don't offer keratin during pregnancy or breastfeeding."], ["Can I colour on the same day?", "Colour first, keratin after. We can do both in one long visit."]],
  },
  "scalp-facial": {
    group: "Care",
    upkeep: "Every 4 weeks",
    suits: "Oily, flaky or itchy scalps; anyone using a lot of dry shampoo.",
    lead: "A deep clean for the skin under your hair: exfoliation, a mask matched to your scalp and a long massage.",
    text: "We look at your scalp under a magnifying camera first, so you can see what we see. Then an exfoliating serum, steam, a mask matched to the result (clay for oily, oils for dry) and ten minutes of pressure-point massage.",
    phases: [["Scan", 5, "Magnified scalp check, shown on screen."], ["Exfoliate", 10, "Serum and gentle brushing."], ["Mask", 15, "Clay or oil mask under steam."], ["Massage", 10, "Pressure-point massage, rinse."]],
    includes: ["Scalp camera check", "Exfoliating serum", "Mask under steam", "Ten-minute massage", "Rinse and rough-dry"],
    after: ["Skip dry shampoo for 48 hours", "Wash with lukewarm water", "Brush before washing to loosen build-up"],
    faq: [["Will it help hair loss?", "It improves scalp health. For hair loss we'll refer you to a dermatologist."], ["Can I add it to a cut?", "Yes, it adds 40 minutes to any cut appointment."]],
  },
};

export const propositions = [
  ["1.0", "A cut is designed for how hair grows.", "Not for the photograph you saved. Growth patterns, density and cowlicks decide the shape."],
  ["2.0", "Every stylist is senior.", "No juniors practising on paying guests. Seven stylists, eight years minimum."],
  ["3.0", "One guest per chair.", "Your stylist stays with you from consultation to finish."],
  ["4.0", "Music below conversation.", "A studio, not a club. You should be able to hear your stylist think."],
  ["5.0", "Prices are fixed.", "What's on the index is what you pay. Long hair isn't a surcharge."],
  ["6.0", "Teach, don't upsell.", "You leave knowing the two-minute routine, not carrying four new bottles."],
];

export const timeline = [
  ["2016", "Studio opens in a former printing press on Chapel Road, three chairs."],
  ["2018", "Colour bar added. Zoya Irani joins as colour director."],
  ["2020", "Closed for 14 weeks. Reopened with fewer chairs and longer appointments."],
  ["2022", "Textured-hair programme led by Sana Qureshi."],
  ["2026", "Eight chairs, seven senior stylists, one long colour bar."],
];

export const qa: Record<string, [string, string][]> = {
  "(01) Booking": [
    ["How do I book?", "With the form on this site, by phone, or on WhatsApp. We confirm within 30 minutes during studio hours."],
    ["Can I request a stylist?", "Yes. Choose one in the form, or pick 'First available' for the earliest slot."],
    ["What's the cancellation policy?", "Free up to 24 hours before. Inside 24 hours we charge 50% of the service."],
  ],
  "(02) Prices": [
    ["Why don't you charge more for long hair?", "Because the price is for the service, not the length. It's fixed and printed on the index."],
    ["Do you take deposits?", "Only for balayage and keratin: 20%, deducted from the final bill."],
    ["How can I pay?", "UPI, cards or cash. Prices include GST."],
  ],
  "(03) Hair": [
    ["Do you cut curly and textured hair?", "Yes. Sana Qureshi leads our textured-hair programme, and every stylist is trained in dry cutting."],
    ["Do I need a patch test for colour?", "Yes, 48 hours before. It's free and takes five minutes; no appointment needed."],
  ],
  "(04) Studio": [
    ["Is the studio accessible?", "We're on the first floor with no lift. Call ahead and we'll arrange a ground-floor chair."],
    ["Can I bring my child?", "Children are welcome for cuts. For long colour appointments we'd suggest coming alone."],
  ],
};

export const services = index.map((r) => ({ ...r, ...specs[r.slug] }));
export type Service = (typeof services)[number];
export const minutes = (s: string) => parseInt(s, 10);

export const team = [
  { name: "Rhea Kapoor", role: "Founder, cutting", years: 14 },
  { name: "Zoya Irani", role: "Colour director", years: 11 },
  { name: "Sana Qureshi", role: "Curly & textured hair", years: 8 },
];

export const reviews = [
  { q: "Twenty minutes of questions before a single cut. Best haircut I've had in Mumbai, and it still works week six.", n: "Aditi R.", s: "Restyle & reshape" },
  { q: "Fixed price, no surprises, no upselling. They taught me a two-minute routine and I actually use it.", n: "Kunal M.", s: "Precision cut" },
  { q: "Sana understood my curls in a way nobody else has. I left with less product and more shape.", n: "Zara S.", s: "Precision cut, curly" },
];
