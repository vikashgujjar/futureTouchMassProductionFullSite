import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* LinguaPro Institute: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-08");
export const to = sitePaths("academy-08");

export const info: SiteInfo = {
  business: "LinguaPro Institute",
  legalName: "LinguaPro Institute",
  industry: "coaching-academies",
  address: "Hauz Khas, New Delhi 110016",
  city: "New Delhi",
  phone: "+91 11 4170 2255",
  email: "hello@linguapro.in",
  hours: [["Classes", "Mon – Sat, 8 am – 9 pm"], ["Conversation club", "Fridays, 7 pm, free"], ["Next batches", "July"]],
  updated: "1 December 2026",
  deposit: "Level fees are paid at enrolment. Your seat is held for 48 hours while we send the payment link.",
};

export const links = [
  { label: "Languages & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "french",
    name: "French",
    tag: "A1 – C1",
    photo: p.gallery[0],
    line: "From bonjour to fluent, with our head of French from Lyon.",
    lead: "French from complete beginner to advanced, led by Claire Dubois, with preparation for the official French exams if you want a certificate.",
    facts: [["Levels", "A1 to C1"], ["Fee", "₹16,000 / level"], ["Hours", "About 70 per level"], ["Head of French", "Claire Dubois"]],
    faq: [["How long to reach B1?", "About nine months at three classes a week."]],
  },
  {
    slug: "german",
    name: "German",
    tag: "A1 – C1",
    photo: p.gallery[4],
    line: "For study, work and moving to Germany.",
    lead: "German for students, professionals and anyone planning to move, from A1 to C1, taught by Jonas Becker and team, with exam preparation.",
    facts: [["Levels", "A1 to C1"], ["Fee", "₹16,000 / level"], ["Hours", "About 70 per level"], ["Teacher", "Jonas Becker"]],
    faq: [["Which level do I need for a German university?", "Usually B2 or C1; check with your university."]],
  },
  {
    slug: "spanish",
    name: "Spanish",
    tag: "A1 – C1",
    photo: p.gallery[2],
    line: "Conversational Spanish for travel and work.",
    lead: "Spanish with a focus on speaking from day one, for travel, work and the joy of it, from beginner to advanced.",
    facts: [["Levels", "A1 to C1"], ["Fee", "₹16,000 / level"], ["Hours", "About 70 per level"], ["Format", "In class or online"]],
    faq: [["Latin American or Spain Spanish?", "We teach standard Spanish and point out the differences."]],
  },
  {
    slug: "japanese",
    name: "Japanese",
    tag: "Beginner to upper-intermediate",
    photo: p.gallery[1],
    line: "Hiragana, katakana, kanji and conversation.",
    lead: "Japanese from the scripts upwards: hiragana, katakana and kanji alongside conversation, with preparation for the official Japanese-language proficiency exams.",
    facts: [["Levels", "Beginner to upper-intermediate"], ["Fee", "₹18,000 / level"], ["Hours", "About 80 per level"], ["Includes", "Script practice"]],
    faq: [["Is Japanese harder than European languages?", "The scripts take time, so levels are a little longer."]],
  },
  {
    slug: "business-english",
    name: "Business English",
    tag: "B1 – C1",
    photo: p.s.study,
    line: "Meetings, emails and presentations for professionals.",
    lead: "English for work: meetings, emails, presentations and negotiations, for working professionals at intermediate to advanced level, with Jonas Becker and team.",
    facts: [["Levels", "B1 to C1"], ["Fee", "₹20,000 / level"], ["Hours", "About 60 per level"], ["Timing", "Evenings and weekends"]],
    faq: [["Can you train our team at the office?", "Yes, ask us for a corporate quote."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Levels": [["How long does each level take?", "About 60 to 80 hours of classes per level, which is roughly three months at three classes a week."]],
  "Format": [["Are classes online or in person?", "Both. Every batch runs in our classroom and live online, so you can switch any week."]],
  "Certificates": [["Will I get a certificate?", "Yes, an institute certificate for each level, and we prepare you for the official international exams if you want one."]],
};
