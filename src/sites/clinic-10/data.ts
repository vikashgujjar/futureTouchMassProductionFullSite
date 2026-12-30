import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* MindSpace Therapy: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-10");
export const to = sitePaths("clinic-10");

export const info: SiteInfo = {
  business: "MindSpace Therapy",
  legalName: "MindSpace Therapy",
  industry: "clinics",
  address: "ITI Road, Aundh, Pune 411007",
  city: "Pune",
  phone: "+91 20 4120 7788",
  email: "hello@mindspacetherapy.in",
  hours: [["Mon – Sat", "9 am – 8 pm"], ["Sunday", "Closed"], ["Replies", "Within one working day"]],
  updated: "1 December 2026",
  deposit: "Sessions are paid before or at each session. Please give 24 hours' notice to cancel or move a session.",
};

export const links = [
  { label: "Therapy & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "individual-therapy",
    name: "Individual therapy",
    tag: "₹2,200 · 50 min",
    photo: p.gallery[3],
    line: "Weekly 50-minute sessions for anxiety, low mood, grief, burnout and more.",
    lead: "Individual therapy gives you fifty minutes a week to talk, at your pace, with someone trained to help. People come to us with anxiety, low mood, grief, burnout, relationship worries, or sometimes no single thing at all. Some find six to eight sessions enough; others prefer longer-term work.",
    facts: [["Fee", "₹2,200"], ["Length", "50 minutes"], ["Usually", "Weekly to begin with"], ["Sliding scale", "From ₹900 for students and NGO staff"]],
    faq: [["How many sessions will I need?", "It varies. You can stop whenever you like."], ["What if my therapist isn't the right fit?", "Tell us, and we'll match you with someone else at no extra cost."]],
  },
  {
    slug: "couples-therapy",
    name: "Couples therapy",
    tag: "₹3,400 · 75 min",
    photo: p.gallery[1],
    line: "Longer sessions for couples who want to talk, and listen, more easily.",
    lead: "Couples therapy helps partners understand recurring arguments, rebuild trust and communicate more kindly. Sessions are 75 minutes, and you'll usually meet together, with the occasional individual session if it helps.",
    facts: [["Fee", "₹3,400"], ["Length", "75 minutes"], ["Format", "In person or online"], ["Languages", "English, Hindi, Marathi"]],
    faq: [["Do we both have to come?", "Usually yes, though one partner can start alone."], ["Is it only for couples in crisis?", "No. Many couples come to strengthen a good relationship."]],
  },
  {
    slug: "online-therapy",
    name: "Online therapy",
    tag: "₹2,000 · 50 min",
    photo: p.cta,
    line: "Sessions on an encrypted, no-download video link, from wherever you are.",
    lead: "Online sessions work just as well for most people and fit around work, travel and family. We use an encrypted video link that opens in your browser, with nothing to download. Find a private spot, and use headphones if you can.",
    facts: [["Fee", "₹2,000"], ["Length", "50 minutes"], ["Platform", "Encrypted, no download"], ["Tip", "A private room and headphones"]],
    faq: [["Is online therapy as effective?", "For most people and concerns, yes."], ["Can I switch to in person later?", "Yes, whenever you're ready."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Confidentiality": [["Is what I share confidential?", "Yes. Everything stays between you and your therapist, except in the rare case of a serious risk to your safety or someone else's, which we'd discuss with you first wherever possible."]],
  "Getting started": [["Online or in person?", "Both. Many clients start online and visit the studio when they feel ready."], ["How do I know therapy is working?", "We check in every few sessions about how you're feeling and what's changed. You're free to pause or switch therapists."]],
  "Crisis": [["Is this a crisis service?", "No. If you're in immediate danger, please call 112 or the Tele-MANAS helpline 14416, available 24 × 7."]],
};
