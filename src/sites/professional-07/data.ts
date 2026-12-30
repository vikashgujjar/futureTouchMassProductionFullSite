import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Clarity Business Coaching: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-07");
export const to = sitePaths("professional-07");

export const info: SiteInfo = {
  business: "Clarity Business Coaching",
  legalName: "Clarity Business Coaching",
  industry: "professional-services",
  address: "Bandra Kurla Complex, Mumbai 400051",
  city: "Mumbai",
  phone: "+91 98201 77315",
  email: "anaya@claritycoaching.in",
  hours: [["Sessions", "Mon – Fri, 8 am – 7 pm"], ["Format", "In person in Mumbai or by video"], ["Discovery calls", "30 minutes, free"]],
  updated: "1 December 2026",
  deposit: "Programmes are paid in two instalments: half at the start and half at the midpoint. Fees exclude GST.",
};

export const links = [
  { label: "Programmes", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "founder-coaching",
    name: "1:1 Founder Coaching",
    tag: "₹1,80,000 · 6 months",
    photo: p.about,
    line: "Fortnightly sessions for six months, with WhatsApp access between calls.",
    lead: "Twelve sessions over six months, every second week, working on your plan, your leadership team and your own time. You can message me on WhatsApp between sessions when a decision can't wait.",
    facts: [["Fee", "₹1,80,000"], ["Length", "6 months, 12 sessions"], ["Between calls", "WhatsApp access"], ["Format", "In person or video"]],
    faq: [["Can we extend after six months?", "Yes, month to month."], ["Is it confidential?", "Completely."]],
  },
  {
    slug: "leadership-offsite",
    name: "Leadership Team Offsite",
    tag: "₹2,40,000 · 2 days",
    photo: p.gallery[0],
    line: "A two-day facilitated offsite to set annual priorities and owners.",
    lead: "Two days away from the office with your leadership team. We agree the year's three to five priorities, name an owner for each and set the meeting rhythm that will track them.",
    facts: [["Fee", "₹2,40,000"], ["Length", "2 days"], ["Group", "Up to 10 leaders"], ["Output", "One-page plan with owners"]],
    faq: [["Who arranges the venue?", "You do; I can suggest options. Venue and travel are extra."], ["Is there follow-up?", "A 90-day review call is included."]],
  },
  {
    slug: "founder-circle",
    name: "The Founder Circle",
    tag: "₹96,000 · 1 year",
    photo: p.gallery[4],
    line: "Eight founders, one evening a month, a year of peer accountability.",
    lead: "A small group of eight founders from different industries meets one evening a month for a year. Each member brings one problem; the group holds you to what you commit to.",
    facts: [["Fee", "₹96,000 a year"], ["Group", "8 founders"], ["Meets", "One evening a month"], ["Where", "Mumbai"]],
    faq: [["Are competitors in the same group?", "No, we avoid that."], ["What if I miss a month?", "You get notes and a short catch-up call."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Coaching": [["Who do you work with?", "Founders and MDs of businesses with roughly 10 to 200 people, usually ₹5–100 crore in revenue."], ["Is coaching confidential?", "Completely. Nothing you share is passed on to your team or anyone else."]],
  "Fees": [["How do I pay?", "In two instalments: half at the start and half at the midpoint. Fees exclude GST."]],
  "Format": [["Do we meet in person?", "In Mumbai, yes. Elsewhere we meet by video, with an occasional visit."]],
};
