import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* SmileCraft Dental: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-03");
export const to = sitePaths("clinic-03");

export const info: SiteInfo = {
  business: "SmileCraft Dental",
  legalName: "SmileCraft Dental",
  industry: "clinics",
  address: "Hill Road, Bandra West, Mumbai 400050",
  city: "Mumbai",
  phone: "+91 22 2655 1010",
  email: "hello@smilecraftdental.in",
  hours: [["Mon – Sat", "10 am – 8 pm"], ["Sunday", "Closed"], ["Dental pain", "Same-day slots kept daily"]],
  updated: "1 December 2026",
  deposit: "You receive a written estimate before any treatment. Treatments above ₹15,000 can be paid in zero-cost EMI over 6 or 12 months.",
};

export const links = [
  { label: "Treatments & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "clear-aligners",
    name: "Clear aligners",
    tag: "From ₹85,000",
    photo: p.tall,
    line: "Clear, removable trays planned in 3D, with a preview of your result before you start.",
    lead: "Clear aligners straighten teeth with a series of near-invisible trays you change every week or two. We scan your teeth in 3D, plan the movement and show you a simulated result before you commit. Most cases take 6 to 18 months, with a check-in every six to eight weeks.",
    facts: [["From", "₹85,000"], ["Full treatment", "Up to ₹1,60,000"], ["Typical time", "6–18 months"], ["Check-ins", "Every 6–8 weeks"], ["EMI", "0% over 6 or 12 months"]],
    faq: [["How many hours a day do I wear them?", "About 22 hours; you take them out to eat and brush."], ["Do aligners hurt?", "You'll feel pressure for a day or two with each new set; it settles quickly."]],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth whitening",
    tag: "₹14,000",
    photo: p.gallery[1],
    line: "In-chair whitening in one 60-minute visit, with a take-home kit to keep it.",
    lead: "Professional whitening under supervision is safe for enamel. In one 60-minute visit we can usually lighten teeth by several shades, then give you a take-home kit to keep the result. Some people feel short-term sensitivity, which settles within a day or two.",
    facts: [["Price", "₹14,000"], ["Time", "60 minutes"], ["Includes", "Take-home kit"], ["Sensitivity", "Short-term, if any"]],
    faq: [["Does whitening work on crowns or fillings?", "No, only on natural teeth. We'll tell you if any work would need matching."], ["How long does it last?", "Usually one to two years, longer with the take-home kit."]],
  },
  {
    slug: "dental-implants",
    name: "Dental implants",
    tag: "From ₹38,000",
    photo: p.gallery[2],
    line: "Titanium implants with zirconia crowns, placed with guided surgery.",
    lead: "An implant replaces a missing tooth with a titanium post in the jaw and a natural-looking zirconia crown on top. We plan each implant from a 3D scan and place it with a surgical guide. Healing usually takes two to three months before the final crown.",
    facts: [["From", "₹38,000 per tooth"], ["Includes", "Implant and zirconia crown"], ["Healing", "Usually 2–3 months"], ["EMI", "0% over 6 or 12 months"]],
    faq: [["Am I suitable for an implant?", "Most adults with healthy gums are. A scan at your consultation tells us."], ["Is the surgery painful?", "It's done under local anaesthetic; most people need only mild painkillers afterwards."]],
  },
  {
    slug: "root-canal",
    name: "Root canal",
    tag: "₹14,500 with crown",
    photo: p.s.consult,
    line: "Rotary root canal treatment, often in a single visit, with a crown.",
    lead: "A root canal saves a badly decayed or infected tooth. With rotary instruments it is faster and more comfortable than most people expect, and often finished in one visit. A crown afterwards protects the tooth.",
    facts: [["Molar + crown", "₹14,500"], ["Visits", "Often one"], ["Anaesthetic", "Local"], ["Crown", "Included"]],
    faq: [["Does it hurt?", "With local anaesthetic, it should feel much like a filling."], ["Do I always need a crown?", "For back teeth, almost always; we'll advise for front teeth."]],
  },
  {
    slug: "check-up-clean",
    name: "Clean & check-up",
    tag: "₹1,500",
    photo: p.gallery[3],
    line: "Scaling, polishing, digital X-rays and a full oral exam, every six months.",
    lead: "A six-monthly visit keeps small problems small. We clean and polish your teeth, take digital X-rays where needed and check your teeth, gums and mouth, then tell you honestly whether anything needs doing.",
    facts: [["Price", "₹1,500"], ["Includes", "Scaling, polishing, X-rays, exam"], ["Time", "About 45 minutes"], ["How often", "Every 6 months"]],
    faq: [["Will my gums bleed?", "A little, if they're inflamed; it settles as they get healthier."], ["Do you see children?", "Yes, from age 4."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Costs": [["Do you give estimates?", "Yes, a written estimate before any treatment."], ["Do you offer EMI?", "Yes, zero-cost EMI over 6 or 12 months on treatments above ₹15,000."]],
  "Treatments": [["Does whitening damage enamel?", "Professional whitening under supervision is safe for enamel. Some people feel short-term sensitivity."], ["How long do clear aligners take?", "Most cases take 6 to 18 months. You'll see a 3D preview before you start."]],
  "Visiting": [["I'm anxious about the dentist. Can you help?", "Yes. Tell us when you book; we go at your pace, explain everything first and you can stop at any time."]],
};
